import { contactEndpointInternals } from "./founding-consultation.js";
import { openHouseEvent, openHousePage, openHouseQuestions, openHouseSources } from "../../src/open-house.mjs";

// RSVP endpoint for the open house page (/open-house/). Contact details plus three
// optional tap-to-pick answers. No free text is accepted.
// Stores one row per person per event in D1 and, when enabled, sends the clinic
// mailbox a short internal notice so the front desk sees each sign-up.

const {
  ALLOWED_ORIGINS,
  MIN_FORM_TIME_MS,
  responseHeaders,
  failure,
  json,
  normalizeName,
  normalizeEmail,
  normalizePhone,
  normalizeUserAgent,
  sha256,
  consumeRateLimits,
  readJsonBody,
} = contactEndpointInternals;

const BREVO_URL = "https://api.brevo.com/v3/smtp/email";
const UNAVAILABLE = "Open house sign-ups are temporarily unavailable. Please try again later.";

const GOAL_KEYS = openHouseQuestions.goals.options.map((option) => option.key);
const DURATION_KEYS = new Set(openHouseQuestions.duration.options.map((option) => option.key));
const BARRIER_KEYS = new Set(openHouseQuestions.barrier.options.map((option) => option.key));
const labelFor = (question, key) => question.options.find((option) => option.key === key)?.label || "";

const ALLOWED_FIELDS = new Set([
  ...GOAL_KEYS.map((key) => `goal_${key}`),
  "duration",
  "barrier",
  "full_name",
  "email",
  "phone",
  "contact_consent",
  "updates_consent",
  "consent_version",
  "website",
  "form_started_at",
  "source",
]);

// Kept identical to migrations/0009_open_house_rsvps.sql. Running it here means the
// form works even if the remote migration has not been applied yet.
export const ENSURE_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS open_house_rsvps (
    id TEXT PRIMARY KEY NOT NULL,
    event_key TEXT NOT NULL CHECK (length(event_key) BETWEEN 1 AND 40),
    full_name TEXT NOT NULL CHECK (length(full_name) BETWEEN 2 AND 100),
    email TEXT NOT NULL COLLATE NOCASE CHECK (length(email) BETWEEN 3 AND 254),
    phone TEXT NOT NULL CHECK (length(phone) = 12 AND substr(phone, 1, 2) = '+1'),
    contact_consent INTEGER NOT NULL CHECK (contact_consent = 1),
    updates_consent INTEGER NOT NULL CHECK (updates_consent IN (0, 1)),
    goals TEXT NOT NULL DEFAULT '' CHECK (length(goals) <= 60),
    duration TEXT CHECK (duration IS NULL OR duration IN ('weeks', 'months', 'year_plus')),
    barrier TEXT CHECK (barrier IS NULL OR barrier IN ('where_to_start', 'cost', 'time', 'tried')),
    consent_version TEXT NOT NULL CHECK (length(consent_version) BETWEEN 1 AND 40),
    consented_at TEXT NOT NULL,
    ip_hash TEXT NOT NULL CHECK (length(ip_hash) = 64),
    user_agent TEXT NOT NULL CHECK (length(user_agent) <= 512),
    source_origin TEXT NOT NULL CHECK (source_origin IN ('https://apexwellnessnwi.com', 'https://www.apexwellnessnwi.com')),
    created_at TEXT NOT NULL,
    UNIQUE (event_key, email)
  )
`;

const INSERT_SQL = `
  INSERT INTO open_house_rsvps (
    id, event_key, full_name, email, phone, contact_consent, updates_consent,
    goals, duration, barrier,
    consent_version, consented_at, ip_hash, user_agent, source_origin, created_at
  ) VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT (event_key, email) DO UPDATE SET
    full_name = excluded.full_name,
    phone = excluded.phone,
    updates_consent = excluded.updates_consent,
    goals = excluded.goals,
    duration = excluded.duration,
    barrier = excluded.barrier,
    consent_version = excluded.consent_version,
    consented_at = excluded.consented_at,
    ip_hash = excluded.ip_hash,
    user_agent = excluded.user_agent,
    source_origin = excluded.source_origin
`;

function validate(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return { fields: ["form"] };
  if (Object.keys(payload).some((key) => !ALLOWED_FIELDS.has(key))) return { fields: ["form"] };

  const fields = [];
  const fullName = normalizeName(payload.full_name);
  const email = normalizeEmail(payload.email);
  const phone = normalizePhone(payload.phone);
  const updatesConsent = payload.updates_consent === undefined ? false : payload.updates_consent;

  if (!fullName) fields.push("full_name");
  if (!email) fields.push("email");
  if (!phone) fields.push("phone");
  if (payload.contact_consent !== true) fields.push("contact_consent");
  if (typeof updatesConsent !== "boolean") fields.push("updates_consent");
  if (payload.consent_version !== openHouseEvent.consentVersion) fields.push("consent_version");
  if (payload.website !== undefined && (typeof payload.website !== "string" || payload.website.length > 200)) {
    fields.push("website");
  }
  if (!Number.isSafeInteger(payload.form_started_at)) fields.push("form_started_at");

  // Optional answers. Goals arrive as one boolean per option; the two single-choice
  // questions arrive as an option key, or are absent when skipped.
  const goals = [];
  for (const key of GOAL_KEYS) {
    const value = payload[`goal_${key}`];
    if (value === true) goals.push(key);
    else if (value !== undefined && value !== false) fields.push("form");
  }
  const pick = (name, allowed) => {
    const value = payload[name];
    if (value === undefined || value === "") return null;
    if (typeof value === "string" && allowed.has(value)) return value;
    fields.push(name);
    return null;
  };
  const duration = pick("duration", DURATION_KEYS);
  const barrier = pick("barrier", BARRIER_KEYS);
  // Which sign-up page sent the form (e.g. the Facebook ad copy). Named in the internal notice only; not stored.
  const source = pick("source", new Set(Object.keys(openHouseSources)));

  return {
    fields: [...new Set(fields)],
    value: fields.length ? null : {
      fullName,
      email,
      phone,
      updatesConsent,
      goals,
      duration,
      barrier,
      source,
      website: (payload.website || "").trim(),
      formStartedAt: payload.form_started_at,
    },
  };
}

function notifyConfigured(env) {
  return env?.OPEN_HOUSE_NOTIFY_ENABLED === "true"
    && typeof env?.BREVO_API_KEY === "string" && env.BREVO_API_KEY.length >= 16
    && /^[^\s@]+@apexwellnessnwi\.com$/i.test(env?.BREVO_SENDER_EMAIL || "")
    && /^[^\s@]+@apexwellnessnwi\.com$/i.test(env?.BREVO_REPLY_TO_EMAIL || "");
}

// Internal notice to the clinic mailbox only. Never sent to the person who signed up.
async function notifyClinic(env, rsvp, sendFetch) {
  const lines = [
    `New open house RSVP for ${openHouseEvent.dateLabel}.`,
    "",
    `Name: ${rsvp.fullName}`,
    `Phone: ${rsvp.phone}`,
    `Email: ${rsvp.email}`,
    `Also wants Apex news by email: ${rsvp.updatesConsent ? "yes" : "no"}`,
    "",
    `Would like to change: ${rsvp.goals.map((key) => labelFor(openHouseQuestions.goals, key)).join(", ") || "not answered"}`,
    `On their mind for: ${labelFor(openHouseQuestions.duration, rsvp.duration) || "not answered"}`,
    `Held back by: ${labelFor(openHouseQuestions.barrier, rsvp.barrier) || "not answered"}`,
    `Signed up on: ${rsvp.source ? openHouseSources[rsvp.source] : "the open house page"}`,
    "",
    "They agreed to be emailed, called or texted about this open house.",
  ];
  try {
    await sendFetch(BREVO_URL, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "api-key": env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: { name: "Apex Wellness website", email: env.BREVO_SENDER_EMAIL },
        to: [{ email: env.BREVO_REPLY_TO_EMAIL }],
        subject: "New open house RSVP",
        textContent: lines.join("\n"),
        tags: ["apex-open-house-rsvp"],
      }),
    });
  } catch {
    // The RSVP is already saved. Do not log provider errors, which may contain contact data.
  }
}

async function handlePost(context, origin) {
  const { request, env } = context;
  const sendFetch = context.sendFetch || fetch;

  if (env?.OPEN_HOUSE_RSVP_ENABLED !== "true") return failure(origin, 503, UNAVAILABLE);

  const now = Date.now();
  if (now >= Date.parse(openHouseEvent.rsvpCloses)) {
    return failure(origin, 410, openHousePage.form.closedMessage);
  }

  const contentType = request.headers.get("Content-Type") || "";
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return failure(origin, 415, "Submit the form as JSON.");
  }

  if (!env?.DB || typeof env.DB.prepare !== "function" || typeof env.DB.batch !== "function"
    || typeof env.IP_HASH_SALT !== "string" || env.IP_HASH_SALT.length < 16) {
    return failure(origin, 503, UNAVAILABLE);
  }

  const remoteIp = request.headers.get("CF-Connecting-IP")?.trim();
  if (!remoteIp || remoteIp.length > 64) return failure(origin, 503, UNAVAILABLE);

  const parsed = await readJsonBody(request);
  if (parsed.error === "too_large") return failure(origin, 413, "The submitted form is too large.");
  if (parsed.error) return failure(origin, 400, "The submitted form could not be read.");

  const validation = validate(parsed.value);
  if (validation.fields.length) {
    return failure(origin, 422, "Please check the highlighted fields and try again.", validation.fields);
  }

  const success = () => json(origin, 200, { ok: true, message: openHousePage.form.successMessage });

  // Honeypot: answer as if saved, store nothing.
  if (validation.value.website) return success();

  const elapsed = now - validation.value.formStartedAt;
  if (elapsed >= 0 && elapsed < MIN_FORM_TIME_MS) {
    return failure(origin, 422, "Please wait a moment and try again.", ["form_started_at"]);
  }

  const nowIso = new Date(now).toISOString();
  const ipHash = await sha256(`${env.IP_HASH_SALT}:open-house-rsvp:ip:${remoteIp}`);
  const emailHash = await sha256(`${env.IP_HASH_SALT}:open-house-rsvp:email:${validation.value.email}`);
  const rate = await consumeRateLimits(env.DB, ipHash, emailHash, now, nowIso);
  if (rate.limited) {
    return failure(origin, 429, "Too many requests were received. Please wait and try again.", undefined, {
      "Retry-After": String(rate.retryAfter),
    });
  }

  await env.DB.batch([
    env.DB.prepare(ENSURE_TABLE_SQL),
    env.DB.prepare(INSERT_SQL).bind(
      crypto.randomUUID(),
      openHouseEvent.key,
      validation.value.fullName,
      validation.value.email,
      validation.value.phone,
      validation.value.updatesConsent ? 1 : 0,
      validation.value.goals.join(","),
      validation.value.duration,
      validation.value.barrier,
      openHouseEvent.consentVersion,
      nowIso,
      ipHash,
      normalizeUserAgent(request.headers.get("User-Agent")),
      origin,
      nowIso,
    ),
  ]);

  if (notifyConfigured(env)) {
    const notice = notifyClinic(env, validation.value, sendFetch);
    if (typeof context.waitUntil === "function") context.waitUntil(notice);
    else await notice;
  }

  return success();
}

export async function onRequest(context) {
  const { request } = context;
  const origin = request.headers.get("Origin") || "";

  if (new URL(request.url).protocol !== "https:") {
    return failure(origin, 400, "A secure HTTPS connection is required.");
  }
  if (!ALLOWED_ORIGINS.has(origin)) return failure("", 403, "This request is not allowed.");

  if (request.method === "OPTIONS") {
    const requestedMethod = request.headers.get("Access-Control-Request-Method");
    if (requestedMethod && requestedMethod.toUpperCase() !== "POST") {
      return failure(origin, 405, "This method is not allowed.", undefined, { Allow: "POST, OPTIONS" });
    }
    return new Response(null, {
      status: 204,
      headers: responseHeaders(origin, {
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Max-Age": "600",
      }),
    });
  }

  if (request.method !== "POST") {
    return failure(origin, 405, "This method is not allowed.", undefined, { Allow: "POST, OPTIONS" });
  }

  try {
    return await handlePost(context, origin);
  } catch {
    // Never log database errors, which may contain submitted contact values.
    console.error("Open house RSVP endpoint failure");
    return failure(origin, 500, UNAVAILABLE);
  }
}
