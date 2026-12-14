import assert from "node:assert/strict";
import test from "node:test";

import {
  LINK_TTL_MS,
  OWNER_PATHS,
  SESSION_COOKIE,
  SESSION_TTL_MS,
  formatPhone,
  handleOwnerRequest,
  makeToken,
  readToken,
  signupsCsv,
} from "../functions/api/owner-signups.js";
import { ENSURE_TABLE_SQL } from "../functions/api/open-house.js";
import { openHouseEvent } from "../src/open-house.mjs";
import { handleWorkerRequest } from "../src/worker.mjs";

const ORIGIN = "https://apexwellnessnwi.com";
const NOW = Date.parse("2026-12-14T07:00:00Z");

const ROWS = [
  {
    created_at: "2026-12-06T15:04:00.000Z",
    full_name: "Jordan Example",
    phone: "+12195550142",
    email: "jordan@example.com",
    updates_consent: 1,
    goals: "energy,weight",
    duration: "months",
    barrier: "cost",
  },
  {
    created_at: "2026-12-08T01:30:00.000Z",
    full_name: "Sam <Tester>",
    phone: "+12195550199",
    email: "sam@example.com",
    updates_consent: 0,
    goals: "",
    duration: null,
    barrier: null,
  },
];

function fakeDb({ rows = ROWS, rateCount = 1 } = {}) {
  const calls = [];
  const statement = (sql, values = []) => ({ sql, values, bind: (...bound) => statement(sql, bound) });
  return {
    calls,
    prepare: (sql) => statement(sql),
    batch: async (statements) => {
      calls.push(statements);
      return statements.map((item) => {
        if (item.sql.includes("priority_rate_limits") && item.sql.includes("RETURNING")) return { results: [{ request_count: rateCount }] };
        if (item.sql.includes("FROM open_house_rsvps")) return { results: rows };
        return { results: [] };
      });
    },
  };
}

function env(overrides = {}) {
  return {
    DB: fakeDb(),
    IP_HASH_SALT: "test-salt-value-0123456789",
    LAUNCH_EMAIL_TOKEN_SECRET: "launch-secret-0123456789-abcdefghijklmnop",
    BREVO_API_KEY: "brevo-test-key-0123456789",
    BREVO_SENDER_EMAIL: "shahab@apexwellnessnwi.com",
    OWNER_EMAIL: "shahab@apexwellnessnwi.com",
    ...overrides,
  };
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

function get(path, headers = {}) {
  return new Request(`${ORIGIN}${path}`, { headers });
}

function post(path, headers = { Origin: ORIGIN }) {
  return new Request(`${ORIGIN}${path}`, {
    method: "POST",
    headers: { "CF-Connecting-IP": "203.0.113.9", ...headers },
  });
}

async function sessionCookie(testEnv, now = NOW) {
  const token = await makeToken(testEnv, "session", now, SESSION_TTL_MS);
  return `${SESSION_COOKIE}=${token}`;
}

test("signed-out visitors see only the sign-in button, never the list", async () => {
  const testEnv = env();
  const response = await withClock(NOW, () => handleOwnerRequest({ request: get(OWNER_PATHS.page), env: testEnv }));
  assert.equal(response.status, 200);
  const body = await response.text();
  assert.match(body, /Email me a sign-in link/);
  assert.doesNotMatch(body, /Jordan/);
  assert.doesNotMatch(body, /shahab@/);
  assert.equal(testEnv.DB.calls.length, 0);
  assert.equal(response.headers.get("Cache-Control"), "no-store");
  assert.equal(response.headers.get("X-Robots-Tag"), "noindex, nofollow");
  assert.match(response.headers.get("Content-Security-Policy"), /default-src 'none'/);
  assert.doesNotMatch(response.headers.get("Content-Security-Policy"), /script-src/);
});

test("a valid session shows every sign-up with escaped values and a count", async () => {
  const testEnv = env();
  const cookie = await sessionCookie(testEnv);
  const response = await withClock(NOW, () => handleOwnerRequest({ request: get(OWNER_PATHS.page, { Cookie: cookie }), env: testEnv }));
  assert.equal(response.status, 200);
  const body = await response.text();
  assert.match(body, /<div class="count">2<\/div>/);
  assert.match(body, /Jordan Example/);
  assert.match(body, /Sam &lt;Tester&gt;/);
  assert.doesNotMatch(body, /<Tester>/);
  assert.match(body, /\(219\) 555-0142/);
  assert.match(body, /href="tel:\+12195550142"/);
  assert.match(body, /More energy, Losing weight/);
  assert.match(body, /More energy: 1/);
  assert.match(body, /1 also wants news emails/);
  assert.match(body, /Dec 6, 9:04 AM/);

  const [[ensure, list]] = testEnv.DB.calls;
  assert.equal(ensure.sql, ENSURE_TABLE_SQL);
  assert.deepEqual(list.values, [openHouseEvent.key]);
});

test("expired, tampered, wrong-purpose and other-owner tokens are rejected", async () => {
  const testEnv = env();
  const session = await makeToken(testEnv, "session", NOW, SESSION_TTL_MS);
  assert.equal(await readToken(testEnv, "session", session, NOW + 1_000), true);
  assert.equal(await readToken(testEnv, "session", session, NOW + SESSION_TTL_MS + 1), false);
  assert.equal(await readToken(testEnv, "link", session, NOW), false);
  const [body, mac] = session.split(".");
  assert.equal(await readToken(testEnv, "session", `${body}x.${mac}`, NOW), false);
  assert.equal(await readToken(env({ OWNER_EMAIL: "frontdesk@apexwellnessnwi.com" }), "session", session, NOW), false);
  assert.equal(await readToken(env({ OWNER_SESSION_VERSION: "2" }), "session", session, NOW), false);
  assert.equal(await readToken(env({ LAUNCH_EMAIL_TOKEN_SECRET: "a-different-secret-0123456789-abcdefgh" }), "session", session, NOW), false);

  const expiredCookie = await sessionCookie(testEnv, NOW - SESSION_TTL_MS - 1);
  const response = await withClock(NOW, () => handleOwnerRequest({ request: get(OWNER_PATHS.page, { Cookie: expiredCookie }), env: testEnv }));
  assert.match(await response.text(), /Email me a sign-in link/);
});

test("sign-in emails a link to the owner only, from a same-site post", async () => {
  const testEnv = env();
  const sent = [];
  const sendFetch = async (url, options) => {
    sent.push({ url, body: JSON.parse(options.body), headers: options.headers });
    return new Response(JSON.stringify({ messageId: "x" }), { status: 201 });
  };
  const response = await withClock(NOW, () => handleOwnerRequest({ request: post(OWNER_PATHS.signIn), env: testEnv, sendFetch }));
  assert.equal(response.status, 303);
  assert.equal(response.headers.get("Location"), `${OWNER_PATHS.page}?notice=sent`);
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].body.to, [{ email: "shahab@apexwellnessnwi.com", contactPixelTrackingConsent: false }]);
  assert.equal(sent[0].headers["api-key"], testEnv.BREVO_API_KEY);
  const link = sent[0].body.textContent.match(/https:\/\/apexwellnessnwi\.com\/api\/owner\/verify\?t=(\S+)/);
  assert.ok(link);
  assert.equal(await readToken(testEnv, "link", link[1], NOW + LINK_TTL_MS - 1), true);
  assert.equal(await readToken(testEnv, "link", link[1], NOW + LINK_TTL_MS + 1), false);

  // Browsers send Origin: null on some same-site posts; Sec-Fetch-Site still proves it.
  const fetchSite = await withClock(NOW, () => handleOwnerRequest({
    request: post(OWNER_PATHS.signIn, { Origin: "null", "Sec-Fetch-Site": "same-origin" }), env: testEnv, sendFetch,
  }));
  assert.equal(fetchSite.status, 303);
  assert.equal(sent.length, 2);
});

test("sign-in refuses cross-site posts, GET requests and rate-limited senders", async () => {
  let sends = 0;
  const sendFetch = async () => { sends += 1; return new Response("{}", { status: 201 }); };
  const crossSite = await handleOwnerRequest({ request: post(OWNER_PATHS.signIn, { Origin: "https://evil.example" }), env: env(), sendFetch });
  assert.equal(crossSite.status, 405);
  const noOrigin = await handleOwnerRequest({ request: post(OWNER_PATHS.signIn, { "Sec-Fetch-Site": "cross-site" }), env: env(), sendFetch });
  assert.equal(noOrigin.status, 405);
  const viaGet = await handleOwnerRequest({ request: get(OWNER_PATHS.signIn), env: env(), sendFetch });
  assert.equal(viaGet.status, 405);
  const limited = await withClock(NOW, () => handleOwnerRequest({ request: post(OWNER_PATHS.signIn), env: env({ DB: fakeDb({ rateCount: 99 }) }), sendFetch }));
  assert.equal(limited.headers.get("Location"), `${OWNER_PATHS.page}?notice=limited`);
  assert.equal(sends, 0);
});

test("sign-in stays off without an Apex owner address, a key or email", async () => {
  let sends = 0;
  const sendFetch = async () => { sends += 1; return new Response("{}", { status: 201 }); };
  for (const overrides of [
    { OWNER_EMAIL: "someone@gmail.com" },
    { OWNER_EMAIL: undefined },
    { LAUNCH_EMAIL_TOKEN_SECRET: undefined },
    { BREVO_API_KEY: undefined },
  ]) {
    const response = await withClock(NOW, () => handleOwnerRequest({ request: post(OWNER_PATHS.signIn), env: env(overrides), sendFetch }));
    assert.equal(response.headers.get("Location"), `${OWNER_PATHS.page}?notice=unavailable`);
  }
  assert.equal(sends, 0);
});

test("a valid emailed link sets a secure session cookie; a bad one does not", async () => {
  const testEnv = env();
  const link = await makeToken(testEnv, "link", NOW, LINK_TTL_MS);
  const good = await withClock(NOW + 60_000, () => handleOwnerRequest({ request: get(`${OWNER_PATHS.verify}?t=${link}`), env: testEnv }));
  assert.equal(good.status, 303);
  assert.equal(good.headers.get("Location"), OWNER_PATHS.page);
  const cookie = good.headers.get("Set-Cookie");
  assert.match(cookie, new RegExp(`^${SESSION_COOKIE}=`));
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /Secure/);
  assert.match(cookie, /SameSite=Lax/);
  assert.match(cookie, /Path=\//);
  assert.equal(await readToken(testEnv, "session", cookie.split(";")[0].split("=")[1], NOW + 60_000), true);

  const late = await withClock(NOW + LINK_TTL_MS + 1, () => handleOwnerRequest({ request: get(`${OWNER_PATHS.verify}?t=${link}`), env: testEnv }));
  assert.equal(late.headers.get("Location"), `${OWNER_PATHS.page}?notice=expired`);
  assert.equal(late.headers.get("Set-Cookie"), null);

  const session = await makeToken(testEnv, "session", NOW, SESSION_TTL_MS);
  const wrongKind = await withClock(NOW, () => handleOwnerRequest({ request: get(`${OWNER_PATHS.verify}?t=${session}`), env: testEnv }));
  assert.equal(wrongKind.headers.get("Set-Cookie"), null);
});

test("sign-out clears the cookie", async () => {
  const response = await handleOwnerRequest({ request: post(OWNER_PATHS.signOut), env: env() });
  assert.equal(response.status, 303);
  assert.match(response.headers.get("Set-Cookie"), new RegExp(`^${SESSION_COOKIE}=; Path=/; Max-Age=0`));
});

test("CSV export needs a session and guards against spreadsheet formulas", async () => {
  const testEnv = env();
  const anonymous = await withClock(NOW, () => handleOwnerRequest({ request: get(OWNER_PATHS.csv), env: testEnv }));
  assert.equal(anonymous.status, 303);
  assert.equal(anonymous.headers.get("Location"), OWNER_PATHS.page);

  const cookie = await sessionCookie(testEnv);
  const response = await withClock(NOW, () => handleOwnerRequest({ request: get(OWNER_PATHS.csv, { Cookie: cookie }), env: testEnv }));
  assert.equal(response.status, 200);
  assert.match(response.headers.get("Content-Type"), /text\/csv/);
  assert.match(response.headers.get("Content-Disposition"), /open-house-2026-12-19-signups\.csv/);
  const csv = await response.text();
  assert.match(csv, /^Signed up \(Central\),Name,Phone,Email/);
  assert.match(csv, /Jordan Example,\(219\) 555-0142,jordan@example\.com,Yes,More energy; Losing weight,A few months,Cost/);

  const risky = signupsCsv([{ ...ROWS[0], full_name: "=HYPERLINK(\"x\")" }]);
  assert.match(risky, /"'=HYPERLINK\(""x""\)"/);
});

test("the Worker routes owner paths and the phone formatter is stable", async () => {
  const response = await withClock(NOW, () => handleWorkerRequest(get(OWNER_PATHS.page), env()));
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Email me a sign-in link/);
  const unknown = await handleWorkerRequest(get("/api/owner/other"), env());
  assert.equal(unknown.status, 404);
  assert.equal(formatPhone("+12195255100"), "(219) 525-5100");
  assert.equal(formatPhone("bad"), "bad");
});

test("the /book short link sends people to the Tebra booking page only from /book", async () => {
  for (const path of ["/book", "/book/"]) {
    const response = await handleWorkerRequest(get(path), env());
    assert.equal(response.status, 302);
    assert.equal(response.headers.get("Location"), "https://d2oe0ra32qx05a.cloudfront.net/?practiceKey=k_1_117405");
    assert.equal(response.headers.get("Cache-Control"), "no-store");
  }
  const subpage = await handleWorkerRequest(get("/book/weight-loss/"), env());
  assert.notEqual(subpage.status, 302);
});
