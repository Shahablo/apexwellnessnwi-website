import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { ENSURE_TABLE_SQL, onRequest } from "../functions/api/open-house.js";
import { openHouseEvent, openHouseFacebookPage, openHousePage, openHouseQuestions } from "../src/open-house.mjs";
import { handleWorkerRequest } from "../src/worker.mjs";

const ORIGIN = "https://apexwellnessnwi.com";
const BEFORE_EVENT = Date.parse("2026-12-10T18:00:00Z");

function fakeDb({ rateCount = 1 } = {}) {
  const calls = [];
  const statement = (sql, values = []) => ({
    sql,
    values,
    bind: (...bound) => statement(sql, bound),
    run: async () => ({ success: true }),
  });
  return {
    calls,
    prepare: (sql) => statement(sql),
    batch: async (statements) => {
      calls.push(statements);
      return statements.map((item) => (item.sql.includes("priority_rate_limits") && item.sql.includes("RETURNING")
        ? { results: [{ request_count: rateCount }] }
        : { results: [] }));
    },
  };
}

function env(overrides = {}) {
  return {
    DB: fakeDb(),
    IP_HASH_SALT: "test-salt-value-0123456789",
    OPEN_HOUSE_RSVP_ENABLED: "true",
    ...overrides,
  };
}

function payload(overrides = {}) {
  return {
    full_name: "Jordan Example",
    email: "Jordan@Example.com",
    phone: "(219) 555-0142",
    contact_consent: true,
    updates_consent: false,
    consent_version: openHouseEvent.consentVersion,
    website: "",
    form_started_at: BEFORE_EVENT - 5_000,
    ...overrides,
  };
}

function post(body, headers = {}) {
  return new Request(`${ORIGIN}${openHouseEvent.endpoint}`, {
    method: "POST",
    headers: { Origin: ORIGIN, "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.9", ...headers },
    body: JSON.stringify(body),
  });
}

async function withClock(now, run) {
  const original = Date.now;
  Date.now = () => now;
  try {
    return await run();
  } finally {
    Date.now = original;
  }
}

test("open house RSVP saves contact details and consent for the event", async () => {
  const testEnv = env();
  const response = await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload({ updates_consent: true, goal_energy: true, goal_sleep: true, goal_hair: false, duration: "months" })), env: testEnv }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, message: openHousePage.form.successMessage });

  const [, saveBatch] = testEnv.DB.calls;
  assert.equal(saveBatch[0].sql, ENSURE_TABLE_SQL);
  const insert = saveBatch[1];
  assert.match(insert.sql, /INSERT INTO open_house_rsvps/);
  assert.equal(insert.values[1], openHouseEvent.key);
  assert.equal(insert.values[2], "Jordan Example");
  assert.equal(insert.values[3], "jordan@example.com");
  assert.equal(insert.values[4], "+12195550142");
  assert.equal(insert.values[5], 1);
  assert.equal(insert.values[6], "energy,sleep");
  assert.equal(insert.values[7], "months");
  assert.equal(insert.values[8], null, "a skipped question is stored as null");
  assert.equal(insert.values[9], openHouseEvent.consentVersion);
  assert.match(insert.values[11], /^[0-9a-f]{64}$/);
  assert.ok(!insert.values.includes("203.0.113.9"), "raw IP address must not be stored");
});

test("open house RSVP requires name, phone, email and the contact consent", async () => {
  const response = await withClock(BEFORE_EVENT, () => onRequest({
    request: post(payload({ full_name: "J", phone: "555", email: "nope", contact_consent: false })),
    env: env(),
  }));
  assert.equal(response.status, 422);
  const body = await response.json();
  assert.deepEqual(body.fields.sort(), ["contact_consent", "email", "full_name", "phone"]);
});

test("open house RSVP rejects unknown fields, including health details", async () => {
  const response = await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload({ care_interest: "weight" })), env: env() }));
  assert.equal(response.status, 422);
  assert.deepEqual((await response.json()).fields, ["form"]);
});

test("open house RSVP accepts only the listed answer options", async () => {
  const badPick = await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload({ barrier: "my knee hurts" })), env: env() }));
  assert.equal(badPick.status, 422);
  assert.deepEqual((await badPick.json()).fields, ["barrier"]);
  const badGoal = await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload({ goal_energy: "very tired" })), env: env() }));
  assert.equal(badGoal.status, 422);
});

test("open house RSVP honeypot answers success without storing anything", async () => {
  const testEnv = env();
  const response = await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload({ website: "spam.example" })), env: testEnv }));
  assert.equal(response.status, 200);
  assert.equal(testEnv.DB.calls.length, 0);
});

test("open house RSVP is rate limited", async () => {
  const testEnv = env({ DB: fakeDb({ rateCount: 99 }) });
  const response = await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload()), env: testEnv }));
  assert.equal(response.status, 429);
  assert.equal(testEnv.DB.calls.length, 1, "nothing is saved after the rate-limit check");
});

test("open house RSVP closes when the event ends and can be switched off", async () => {
  const closed = await withClock(Date.parse(openHouseEvent.rsvpCloses), () => onRequest({ request: post(payload()), env: env() }));
  assert.equal(closed.status, 410);
  const off = await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload()), env: env({ OPEN_HOUSE_RSVP_ENABLED: "false" }) }));
  assert.equal(off.status, 503);
});

test("open house RSVP refuses other origins and other methods", async () => {
  const foreign = await onRequest({ request: post(payload(), { Origin: "https://example.com" }), env: env() });
  assert.equal(foreign.status, 403);
  const get = await onRequest({ request: new Request(`${ORIGIN}${openHouseEvent.endpoint}`, { headers: { Origin: ORIGIN } }), env: env() });
  assert.equal(get.status, 405);
});

test("open house RSVP sends the clinic an internal notice only when configured", async () => {
  const sent = [];
  const sendFetch = async (url, init) => { sent.push({ url, body: JSON.parse(init.body) }); return new Response("{}", { status: 201 }); };
  const notifyEnv = env({
    OPEN_HOUSE_NOTIFY_ENABLED: "true",
    BREVO_API_KEY: "test-brevo-key-0123456789",
    BREVO_SENDER_EMAIL: "shahab@apexwellnessnwi.com",
    BREVO_REPLY_TO_EMAIL: "shahab@apexwellnessnwi.com",
  });
  await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload()), env: notifyEnv, sendFetch }));
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].body.to, [{ email: "shahab@apexwellnessnwi.com" }]);
  assert.match(sent[0].body.textContent, /Jordan Example/);

  sent.length = 0;
  await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload()), env: env(), sendFetch }));
  assert.equal(sent.length, 0);
});

test("open house RSVP accepts the Facebook page source and names it in the notice only", async () => {
  const sent = [];
  const sendFetch = async (url, init) => { sent.push({ url, body: JSON.parse(init.body) }); return new Response("{}", { status: 201 }); };
  const notifyEnv = env({
    OPEN_HOUSE_NOTIFY_ENABLED: "true",
    BREVO_API_KEY: "test-brevo-key-0123456789",
    BREVO_SENDER_EMAIL: "shahab@apexwellnessnwi.com",
    BREVO_REPLY_TO_EMAIL: "shahab@apexwellnessnwi.com",
  });
  const response = await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload({ source: "facebook" })), env: notifyEnv, sendFetch }));
  assert.equal(response.status, 200);
  assert.match(sent[0].body.textContent, /Signed up on: the Facebook ad page/);
  const [, saveBatch] = notifyEnv.DB.calls;
  assert.ok(!saveBatch[1].values.includes("facebook"), "the source is not stored");

  sent.length = 0;
  await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload()), env: notifyEnv, sendFetch }));
  assert.match(sent[0].body.textContent, /Signed up on: the open house page/);

  const unknown = await withClock(BEFORE_EVENT, () => onRequest({ request: post(payload({ source: "tiktok" })), env: env() }));
  assert.equal(unknown.status, 422);
  assert.deepEqual((await unknown.json()).fields, ["source"]);
});

test("Facebook ad copy of the open house page uses the same form, tags its source and stays out of search", async () => {
  const html = await readFile(new URL("../public/open-house/fb/index.html", import.meta.url), "utf8");
  assert.equal(openHouseFacebookPage.slug, "/open-house/fb/");
  assert.ok(html.includes(openHouseEvent.dateLabel) && html.includes(openHouseEvent.timeLabel));
  assert.ok(html.includes(`action="${openHouseEvent.endpoint}"`));
  assert.ok(html.includes(`value="${openHouseEvent.consentVersion}"`));
  assert.ok(html.includes('<input name="source" type="hidden" value="facebook">'));
  assert.match(html, /<meta name="robots" content="noindex,follow">/);
  assert.ok(html.includes('<link rel="canonical" href="https://apexwellnessnwi.com/open-house/fb/">'));
  assert.ok(html.includes("InBody"));
  assert.doesNotMatch(html, /while supplies last/i);
  assert.doesNotMatch(html, /Bakhsh|Atif/i);
  const main = await readFile(new URL("../public/open-house/index.html", import.meta.url), "utf8");
  assert.ok(!main.includes('name="source"'), "the main page sends no source");
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.ok(!sitemap.includes("/open-house/fb/"));
  assert.ok(sitemap.includes("/open-house/"));
});

test("worker routes the exact open house RSVP path", async () => {
  const response = await handleWorkerRequest(new Request(`${ORIGIN}${openHouseEvent.endpoint}`, { headers: { Origin: ORIGIN } }), env());
  assert.equal(response.status, 405);
  const lookalike = await handleWorkerRequest(new Request(`${ORIGIN}${openHouseEvent.endpoint}/`, { headers: { Origin: ORIGIN } }), env());
  assert.equal(lookalike.status, 404);
});

test("open house page shows the event facts and a tap-to-pick form", async () => {
  const html = await readFile(new URL("../public/open-house/index.html", import.meta.url), "utf8");
  assert.ok(html.includes(openHouseEvent.dateLabel));
  assert.ok(html.includes(openHouseEvent.timeLabel));
  assert.ok(html.includes(`action="${openHouseEvent.endpoint}"`));
  assert.ok(html.includes(`value="${openHouseEvent.consentVersion}"`));
  for (const name of ["full_name", "phone", "email", "contact_consent", "updates_consent", "website", "form_started_at"]) {
    assert.ok(html.includes(`name="${name}"`), `form is missing ${name}`);
  }
  const formHtml = html.slice(html.indexOf('<form id="consultation-form"'), html.indexOf("</form>", html.indexOf('<form id="consultation-form"')));
  assert.doesNotMatch(formHtml, /<textarea|<select/i, "the form must not collect free text");
  const textInputs = [...formHtml.matchAll(/<input\b[^>]*type="text"[^>]*>/g)].map(([tag]) => tag.match(/name="([^"]+)"/)[1]);
  assert.deepEqual(textInputs.sort(), ["full_name", "website"], "only the name and the hidden spam trap are typed text");
  for (const option of openHouseQuestions.goals.options) assert.ok(formHtml.includes(`name="goal_${option.key}"`));
  assert.ok(formHtml.includes('name="duration"') && formHtml.includes('name="barrier"'));
  assert.doesNotMatch(formHtml, /name="(?:goal_[a-z_]+|duration|barrier)"[^>]*required/, "the questions stay optional");
  assert.doesNotMatch(html, /Bakhsh|Atif/i);
  const redirects = await readFile(new URL("../public/_redirects", import.meta.url), "utf8");
  assert.match(redirects, /^\/openhouse \/open-house\/ 301$/m);
});

test("open house migration matches the table the endpoint ensures", async () => {
  const migration = await readFile(new URL("../migrations/0009_open_house_rsvps.sql", import.meta.url), "utf8");
  const normalize = (sql) => sql.replace(/--.*$/gm, "").replace(/\s+/g, " ").trim();
  const table = normalize(migration).match(/CREATE TABLE IF NOT EXISTS open_house_rsvps \(.*?\) ?;/)[0].replace(/ ?;$/, "");
  assert.equal(table, normalize(ENSURE_TABLE_SQL));
});
