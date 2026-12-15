# Open house sign-up page

Added December 5, 2026 at the owner's request. Page: `/open-house/` (short links `/openhouse` and `/open-house` redirect to it). Endpoint: `POST /api/open-house-rsvp`.

## Facebook ad copy

Added December 15, 2026 at Khalid's request (Atlas), approved by the owner: `/open-house/fb/` is the same form for Facebook ad traffic only. Its headline and highlights match the ad video and the December 15 carousel (InBody scans with Steph Maderas, Dr. Nicole Gray of Pursuit PT, snacks, free parking). It is `noindex`, outside navigation and the sitemap, so it does not compete with `/open-house/` in search.

The form sends a hidden `source=facebook`. The endpoint accepts only the keys in `openHouseSources` and names the source in the clinic notice ("Signed up on: the Facebook ad page"). The RSVP table has no source column, so the owner sign-ups page and CSV do not show it; adding one needs a D1 migration, which the release procedure requires to be approved separately. Page views for this URL count under its own page key in first-party measurement, and UTM tags on the ad link are recorded there too.

## What it collects

Name, cell phone and email (required), a required consent to be emailed, called or texted about that open house, and an optional consent to Apex news emails. Three optional tap-to-pick questions record what the person would like to change, how long it has been on their mind and what has held them back. There is no free-text field. The Privacy Policy and Communications Consent pages describe this form; keep them in step with any change here.

## Where the facts live

`src/open-house.mjs` holds the event date, times, copy, questions, consent version and the moment sign-ups close. The page, the endpoint and the tests all read from it. To run another event, change `key`, the dates and the copy. Sign-ups are stored per event key, so earlier events stay intact.

## Storage and notices

Rows go to the D1 table `open_house_rsvps` (migration `0009_open_house_rsvps.sql`). The endpoint also runs the same `CREATE TABLE IF NOT EXISTS` before each insert, so the form works whether or not the remote migration has been applied yet. Applying the migration later is safe.

When `OPEN_HOUSE_NOTIFY_ENABLED` is `"true"` and Brevo is configured, each sign-up sends one internal notice to `BREVO_REPLY_TO_EMAIL` with the contact details and any answers. Nothing is emailed to the person who signed up. Set the variable to `"false"` to stop notices; set `OPEN_HOUSE_RSVP_ENABLED` to `"false"` to switch the form off.

Read the list from the owner's machine with:

```
npx wrangler d1 execute apexwellness-priority --remote --command "SELECT created_at, full_name, phone, email, updates_consent, goals, duration, barrier FROM open_house_rsvps WHERE event_key = 'open-house-2026-12-19' ORDER BY created_at"
```

## Limits to know

- The optional news-email consent is recorded only. It does not enroll anyone in the Launch List email queue, so any later campaign needs its own unsubscribe handling.
- Texts under the event consent are sent by staff by hand. There is no automated STOP handling on the site.
- First-party measurement does not count this form; count sign-ups from the table.
- Sign-ups close automatically when the event ends (`rsvpCloses`).
