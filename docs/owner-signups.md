# Owner sign-ups page

Added December 14, 2026 at the owner's request, so he can see who has signed up for the open house from his phone.

Short link: `https://apexwellnessnwi.com/signups` (redirects to `/api/owner/signups`).

## How sign-in works

1. The page shows one button: "Email me a sign-in link". Nobody types an address.
2. The Worker emails a link through Brevo to `OWNER_EMAIL` (a wrangler var; must be an `@apexwellnessnwi.com` address). The link works for 20 minutes.
3. Opening the link sets an HttpOnly, Secure, SameSite=Lax `__Host-apex_owner` cookie that lasts 14 days on that device.
4. "Sign out" clears it.

Tokens are HMAC-signed. The key is `OWNER_SESSION_SECRET` when set (32+ characters); otherwise it is derived from the existing `LAUNCH_EMAIL_TOKEN_SECRET` with a separate label, so owner tokens never match email links. To sign out every device at once, set the `OWNER_SESSION_VERSION` var to a new value. Link requests share the contact-form rate limiter (10 per hour per IP, 5 per hour in total for the owner address).

## What it shows

The current open house (`src/open-house.mjs` key) from `open_house_rsvps`: count, goal tally, and each person's name, tap-to-call phone, email, answers and sign-up time in Central. "Download for Sheets (CSV)" exports the same list; cells that start with `=`, `+`, `-` or `@` are prefixed with `'` so spreadsheets don't run them.

The page sends no scripts, is `no-store` and `noindex`, and sits under `/api/`, which robots.txt already disallows.

## Limits

- Only one address can sign in. Adding staff means changing `OWNER_EMAIL` handling.
- It depends on Brevo. If Brevo is down, the page says sign-in is unavailable; the list stays readable with wrangler (see `open-house-rsvp.md`).
