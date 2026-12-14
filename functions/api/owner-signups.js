import { contactEndpointInternals } from "./founding-consultation.js";
import { ENSURE_TABLE_SQL } from "./open-house.js";
import { openHouseEvent, openHouseQuestions } from "../../src/open-house.mjs";

// Private owner page listing open house sign-ups (owner request December 14, 2026).
// Sign-in is a one-time link emailed to OWNER_EMAIL (an @apexwellnessnwi.com
// address set in wrangler vars). Nobody types an address, so the page reveals
// nothing about who has access and can only ever mail the owner's own inbox.
// The link sets a signed, HttpOnly session cookie; no passwords are stored.

const { ALLOWED_ORIGINS, sha256, consumeRateLimits } = contactEndpointInternals;

export const OWNER_PATHS = Object.freeze({
  page: "/api/owner/signups",
  csv: "/api/owner/signups.csv",
  signIn: "/api/owner/sign-in",
  verify: "/api/owner/verify",
  signOut: "/api/owner/sign-out",
});

const ORIGIN = "https://apexwellnessnwi.com";
const BREVO_URL = "https://api.brevo.com/v3/smtp/email";
export const SESSION_COOKIE = "__Host-apex_owner";
export const LINK_TTL_MS = 20 * 60 * 1_000;
export const SESSION_TTL_MS = 14 * 24 * 60 * 60 * 1_000;
const KEY_LABEL = "apex-owner-access-v1";

const LIST_SQL = `
  SELECT created_at, full_name, phone, email, updates_consent, goals, duration, barrier
  FROM open_house_rsvps
  WHERE event_key = ?
  ORDER BY created_at
`;

const encoder = new TextEncoder();

// ---------- configuration ----------

export function ownerEmail(env) {
  const value = typeof env?.OWNER_EMAIL === "string" ? env.OWNER_EMAIL.trim().toLowerCase() : "";
  return /^[^\s@]+@apexwellnessnwi\.com$/.test(value) ? value : null;
}

function sessionVersion(env) {
  const value = typeof env?.OWNER_SESSION_VERSION === "string" ? env.OWNER_SESSION_VERSION.trim() : "";
  return value || "1";
}

// Prefer a dedicated OWNER_SESSION_SECRET. Until one is set, derive a separate key from the
// existing launch-email secret, so owner tokens can never be confused with email links.
async function signingKey(env) {
  const own = typeof env?.OWNER_SESSION_SECRET === "string" && env.OWNER_SESSION_SECRET.length >= 32
    ? env.OWNER_SESSION_SECRET : null;
  const fallback = typeof env?.LAUNCH_EMAIL_TOKEN_SECRET === "string" && env.LAUNCH_EMAIL_TOKEN_SECRET.length >= 32
    ? env.LAUNCH_EMAIL_TOKEN_SECRET : null;
  const base = own || fallback;
  if (!base) return null;
  const root = await crypto.subtle.importKey("raw", encoder.encode(base), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const derived = await crypto.subtle.sign("HMAC", root, encoder.encode(KEY_LABEL));
  return crypto.subtle.importKey("raw", derived, { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

function emailReady(env) {
  return typeof env?.BREVO_API_KEY === "string" && env.BREVO_API_KEY.length >= 16
    && /^[^\s@]+@apexwellnessnwi\.com$/i.test(env?.BREVO_SENDER_EMAIL || "");
}

function dbReady(env) {
  return env?.DB && typeof env.DB.prepare === "function" && typeof env.DB.batch === "function";
}

// ---------- tokens ----------

function toBase64Url(bytes) {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(value) {
  try {
    const binary = atob(value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (value.length % 4)) % 4));
    return Uint8Array.from(binary, (character) => character.charCodeAt(0));
  } catch {
    return null;
  }
}

export async function makeToken(env, purpose, now, ttl) {
  const key = await signingKey(env);
  const email = ownerEmail(env);
  if (!key || !email) return null;
  const nonce = toBase64Url(crypto.getRandomValues(new Uint8Array(12)));
  const body = toBase64Url(encoder.encode(JSON.stringify({ p: purpose, e: email, v: sessionVersion(env), x: now + ttl, n: nonce })));
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(`${purpose}.${body}`));
  return `${body}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function readToken(env, purpose, token, now) {
  if (typeof token !== "string" || token.length > 600 || !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)) return false;
  const key = await signingKey(env);
  const email = ownerEmail(env);
  if (!key || !email) return false;
  const [body, mac] = token.split(".");
  const signature = fromBase64Url(mac);
  if (!signature || signature.length !== 32) return false;
  const valid = await crypto.subtle.verify("HMAC", key, signature, encoder.encode(`${purpose}.${body}`));
  if (!valid) return false;
  let claims;
  try {
    claims = JSON.parse(new TextDecoder().decode(fromBase64Url(body)));
  } catch {
    return false;
  }
  return claims?.p === purpose
    && claims.e === email
    && claims.v === sessionVersion(env)
    && Number.isSafeInteger(claims.x)
    && now < claims.x;
}

function cookieValue(request, name) {
  const header = request.headers.get("Cookie") || "";
  for (const part of header.split(";")) {
    const [rawName, ...rest] = part.trim().split("=");
    if (rawName === name) return rest.join("=");
  }
  return null;
}

async function signedIn(request, env, now) {
  return readToken(env, "session", cookieValue(request, SESSION_COOKIE), now);
}

// ---------- responses ----------

function securityHeaders(extra = {}) {
  return {
    "Cache-Control": "no-store",
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
    "Permissions-Policy": "camera=(), geolocation=(), microphone=()",
    // same-origin, not no-referrer: with no-referrer, browsers send "Origin: null" on form
    // POSTs, which would defeat the same-site check on sign-in and sign-out.
    "Referrer-Policy": "same-origin",
    "Strict-Transport-Security": "max-age=15552000; includeSubDomains",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "X-Robots-Tag": "noindex, nofollow",
    ...extra,
  };
}

function html(status, body, extra) {
  return new Response(body, { status, headers: securityHeaders({ "Content-Type": "text/html; charset=utf-8", ...extra }) });
}

function redirect(location, extra = {}) {
  return new Response(null, { status: 303, headers: securityHeaders({ Location: location, ...extra }) });
}

const escapeHtml = (value) => String(value ?? "")
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const STYLE = `
  :root { color-scheme: light; --ink:#16302b; --muted:#5b6b67; --line:#dfe6e3; --accent:#1f6f5c; --bg:#f6f8f7; }
  * { box-sizing: border-box; }
  body { margin:0; font: 16px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color:var(--ink); background:var(--bg); }
  main { max-width: 760px; margin: 0 auto; padding: 24px 16px 48px; }
  h1 { font-size: 1.5rem; margin: 0 0 4px; }
  .sub { color: var(--muted); margin: 0 0 20px; }
  .count { font-size: 3rem; font-weight: 700; line-height: 1; color: var(--accent); }
  .panel { background:#fff; border:1px solid var(--line); border-radius:12px; padding:16px; margin: 0 0 14px; }
  .tally { display:flex; flex-wrap:wrap; gap:8px; margin-top:10px; }
  .chip { background:#eef4f1; border-radius:999px; padding:4px 10px; font-size:.9rem; }
  .person h2 { font-size:1.1rem; margin:0 0 2px; }
  .person .when { color:var(--muted); font-size:.85rem; margin:0 0 8px; }
  .person a { color: var(--accent); }
  .person dl { margin: 8px 0 0; display:grid; grid-template-columns: max-content 1fr; gap: 2px 12px; font-size:.92rem; }
  .person dt { color: var(--muted); }
  .person dd { margin: 0; }
  .actions { display:flex; flex-wrap:wrap; gap:10px; margin: 18px 0; }
  button, .button { font: inherit; border:0; border-radius:10px; padding:10px 16px; background:var(--accent); color:#fff; text-decoration:none; cursor:pointer; }
  .button.secondary, button.secondary { background:#fff; color:var(--ink); border:1px solid var(--line); }
  .note { color: var(--muted); font-size: .85rem; }
  .notice { background:#fff7e0; border:1px solid #f0dc9a; border-radius:10px; padding:10px 12px; margin: 0 0 16px; }
  @media print { .actions, .no-print { display:none; } body { background:#fff; } .panel { break-inside: avoid; } }
`;

function shell(title, inner) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${escapeHtml(title)} | Apex Wellness</title>
<style>${STYLE}</style>
</head>
<body><main>${inner}</main></body>
</html>`;
}

const NOTICES = {
  sent: "Check your Apex inbox. The sign-in link works for 20 minutes.",
  expired: "That sign-in link expired or was already replaced. Send a new one.",
  limited: "Too many links were requested. Wait a few minutes and try again.",
  unavailable: "Sign-in isn't available right now. Try again later.",
  "signed-out": "You're signed out.",
};

function signInPage(notice) {
  const message = NOTICES[notice] ? `<p class="notice">${escapeHtml(NOTICES[notice])}</p>` : "";
  return shell("Owner sign-in", `
    <h1>Open house sign-ups</h1>
    <p class="sub">Private page for the clinic owner.</p>
    ${message}
    <div class="panel">
      <p>We'll email a sign-in link to the owner's Apex inbox.</p>
      <form method="post" action="${OWNER_PATHS.signIn}">
        <button type="submit">Email me a sign-in link</button>
      </form>
    </div>`);
}

function labelFor(question, key) {
  return question.options.find((option) => option.key === key)?.label || "";
}

function goalLabels(goals) {
  return String(goals || "").split(",").filter(Boolean).map((key) => labelFor(openHouseQuestions.goals, key)).filter(Boolean);
}

export function formatPhone(phone) {
  const match = /^\+1(\d{3})(\d{3})(\d{4})$/.exec(phone || "");
  return match ? `(${match[1]}) ${match[2]}-${match[3]}` : String(phone || "");
}

const centralTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago", month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
});

function formatWhen(iso) {
  const time = Date.parse(iso);
  return Number.isFinite(time) ? centralTime.format(new Date(time)) : "";
}

function listPage(rows) {
  const goalCounts = new Map(openHouseQuestions.goals.options.map((option) => [option.label, 0]));
  for (const row of rows) for (const label of goalLabels(row.goals)) goalCounts.set(label, goalCounts.get(label) + 1);
  const tally = [...goalCounts].filter(([, count]) => count > 0)
    .map(([label, count]) => `<span class="chip">${escapeHtml(label)}: ${count}</span>`).join("");
  const newsCount = rows.filter((row) => Number(row.updates_consent) === 1).length;

  const people = rows.map((row) => {
    const goals = goalLabels(row.goals).join(", ") || "Not answered";
    const duration = labelFor(openHouseQuestions.duration, row.duration) || "Not answered";
    const barrier = labelFor(openHouseQuestions.barrier, row.barrier) || "Not answered";
    const phone = formatPhone(row.phone);
    return `
    <section class="panel person">
      <h2>${escapeHtml(row.full_name)}</h2>
      <p class="when">Signed up ${escapeHtml(formatWhen(row.created_at))}</p>
      <a href="tel:${escapeHtml(row.phone)}">${escapeHtml(phone)}</a> &middot; <a href="mailto:${escapeHtml(row.email)}">${escapeHtml(row.email)}</a>
      <dl>
        <dt>Wants to change</dt><dd>${escapeHtml(goals)}</dd>
        <dt>On their mind</dt><dd>${escapeHtml(duration)}</dd>
        <dt>Held back by</dt><dd>${escapeHtml(barrier)}</dd>
        <dt>News emails</dt><dd>${Number(row.updates_consent) === 1 ? "Yes" : "No"}</dd>
      </dl>
    </section>`;
  }).join("");

  return shell("Open house sign-ups", `
    <h1>Open house sign-ups</h1>
    <p class="sub">${escapeHtml(openHouseEvent.dateLabel)}, ${escapeHtml(openHouseEvent.timeLabel)}</p>
    <div class="panel">
      <div class="count">${rows.length}</div>
      <div>${rows.length === 1 ? "person has" : "people have"} signed up. ${newsCount} also ${newsCount === 1 ? "wants" : "want"} news emails.</div>
      ${tally ? `<div class="tally">${tally}</div>` : ""}
    </div>
    <div class="actions">
      <a class="button" href="${OWNER_PATHS.csv}">Download for Sheets (CSV)</a>
      <form method="post" action="${OWNER_PATHS.signOut}"><button class="secondary" type="submit">Sign out</button></form>
    </div>
    ${people || '<p class="panel">No sign-ups yet.</p>'}
    <p class="note">Private contact list. Don't forward or screenshot it outside the clinic. Texts and calls are limited to this open house unless someone checked news emails, and those are email only.</p>`);
}

function csvCell(value) {
  let text = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function signupsCsv(rows) {
  const header = ["Signed up (Central)", "Name", "Phone", "Email", "Wants news emails", "Wants to change", "On their mind", "Held back by"];
  const lines = rows.map((row) => [
    formatWhen(row.created_at),
    row.full_name,
    formatPhone(row.phone),
    row.email,
    Number(row.updates_consent) === 1 ? "Yes" : "No",
    goalLabels(row.goals).join("; "),
    labelFor(openHouseQuestions.duration, row.duration),
    labelFor(openHouseQuestions.barrier, row.barrier),
  ]);
  return [header, ...lines].map((line) => line.map(csvCell).join(",")).join("\r\n") + "\r\n";
}

async function loadRows(env) {
  const [, result] = await env.DB.batch([
    env.DB.prepare(ENSURE_TABLE_SQL),
    env.DB.prepare(LIST_SQL).bind(openHouseEvent.key),
  ]);
  return Array.isArray(result?.results) ? result.results : [];
}

// ---------- handlers ----------

// Only accept sign-in and sign-out posts made from this site's own pages.
function sameSitePost(request) {
  if (request.method !== "POST") return false;
  const origin = request.headers.get("Origin");
  if (origin && origin !== "null") return ALLOWED_ORIGINS.has(origin);
  return request.headers.get("Sec-Fetch-Site") === "same-origin";
}

async function sendSignInLink(context, now) {
  const { request, env } = context;
  const sendFetch = context.sendFetch || fetch;
  const email = ownerEmail(env);
  if (!email || !emailReady(env) || !dbReady(env)
    || typeof env.IP_HASH_SALT !== "string" || env.IP_HASH_SALT.length < 16) {
    return redirect(`${OWNER_PATHS.page}?notice=unavailable`);
  }
  const remoteIp = request.headers.get("CF-Connecting-IP")?.trim() || "unknown";
  const ipHash = await sha256(`${env.IP_HASH_SALT}:owner-sign-in:ip:${remoteIp}`);
  const ownerHash = await sha256(`${env.IP_HASH_SALT}:owner-sign-in:owner:${email}`);
  const rate = await consumeRateLimits(env.DB, ipHash, ownerHash, now, new Date(now).toISOString());
  if (rate.limited) return redirect(`${OWNER_PATHS.page}?notice=limited`);

  const token = await makeToken(env, "link", now, LINK_TTL_MS);
  if (!token) return redirect(`${OWNER_PATHS.page}?notice=unavailable`);
  const link = `${ORIGIN}${OWNER_PATHS.verify}?t=${token}`;

  let response;
  try {
    response = await sendFetch(BREVO_URL, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json", "api-key": env.BREVO_API_KEY },
      body: JSON.stringify({
        sender: { name: "Apex Wellness website", email: env.BREVO_SENDER_EMAIL },
        to: [{ email, contactPixelTrackingConsent: false }],
        subject: "Your sign-in link: open house sign-ups",
        textContent: [
          "Tap to see the open house sign-ups:",
          link,
          "",
          "This link works for 20 minutes and keeps you signed in on that device for 14 days.",
          "If you didn't ask for it, ignore this email.",
        ].join("\n"),
        tags: ["apex-owner-sign-in"],
      }),
    });
  } catch {
    return redirect(`${OWNER_PATHS.page}?notice=unavailable`);
  }
  if (!response || response.status < 200 || response.status >= 300) {
    return redirect(`${OWNER_PATHS.page}?notice=unavailable`);
  }
  return redirect(`${OWNER_PATHS.page}?notice=sent`);
}

async function verifyLink(request, env, now) {
  const token = new URL(request.url).searchParams.get("t");
  if (!(await readToken(env, "link", token, now))) return redirect(`${OWNER_PATHS.page}?notice=expired`);
  const session = await makeToken(env, "session", now, SESSION_TTL_MS);
  if (!session) return redirect(`${OWNER_PATHS.page}?notice=unavailable`);
  const maxAge = Math.floor(SESSION_TTL_MS / 1_000);
  return redirect(OWNER_PATHS.page, {
    "Set-Cookie": `${SESSION_COOKIE}=${session}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`,
  });
}

export function isOwnerPath(pathname) {
  return Object.values(OWNER_PATHS).includes(pathname);
}

export async function handleOwnerRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const now = Date.now();

  if (url.protocol !== "https:") return html(400, shell("Secure connection required", "<p>Use https.</p>"));

  try {
    if (url.pathname === OWNER_PATHS.signIn) {
      if (!sameSitePost(request)) return html(405, shell("Not allowed", "<p>Not allowed.</p>"), { Allow: "POST" });
      return await sendSignInLink(context, now);
    }

    if (url.pathname === OWNER_PATHS.signOut) {
      if (!sameSitePost(request)) return html(405, shell("Not allowed", "<p>Not allowed.</p>"), { Allow: "POST" });
      return redirect(`${OWNER_PATHS.page}?notice=signed-out`, {
        "Set-Cookie": `${SESSION_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
      });
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return html(405, shell("Not allowed", "<p>Not allowed.</p>"), { Allow: "GET, HEAD" });
    }

    if (url.pathname === OWNER_PATHS.verify) return await verifyLink(request, env, now);

    const allowed = await signedIn(request, env, now);
    if (url.pathname === OWNER_PATHS.csv) {
      if (!allowed) return redirect(OWNER_PATHS.page);
      if (!dbReady(env)) return html(503, shell("Unavailable", "<p>The sign-up list isn't available right now.</p>"));
      return new Response(signupsCsv(await loadRows(env)), {
        status: 200,
        headers: securityHeaders({
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${openHouseEvent.key}-signups.csv"`,
        }),
      });
    }

    if (!allowed) return html(200, signInPage(url.searchParams.get("notice")));
    if (!dbReady(env)) return html(503, shell("Unavailable", "<p>The sign-up list isn't available right now.</p>"));
    return html(200, listPage(await loadRows(env)));
  } catch {
    // Never log database or provider errors, which may contain contact data.
    console.error("Owner sign-ups page failure");
    return html(500, shell("Unavailable", "<p>The sign-up list isn't available right now.</p>"));
  }
}
