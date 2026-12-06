-- Open house RSVPs. Contact details plus three optional tap-to-pick answers (goals, how long, what held them back).
-- No clinical intake and no free text.
-- event_key keeps one row per person per event so a later event can reuse the table.
-- The endpoint also runs this same CREATE TABLE IF NOT EXISTS before its first insert,
-- so applying this migration before or after the release is safe either way.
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
);
CREATE INDEX IF NOT EXISTS idx_open_house_rsvps_event_created ON open_house_rsvps (event_key, created_at);
