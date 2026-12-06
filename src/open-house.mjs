import { clinicPhone } from './clinic-facts.mjs';

// The open house sign-up page at /open-house/. Owner request December 5, 2026.
// One place for the event facts: the page, the RSVP endpoint and the tests all read them from here.
// To run another event, change `key`, the dates and the copy; RSVPs are stored per event key.
// `rsvpCloses` is the first moment (UTC) the endpoint stops accepting sign-ups: the event's end, 12:00 p.m. Central.
export const openHouseEvent = Object.freeze({
  key: 'open-house-2026-12-19',
  date: '2026-12-19',
  dateLabel: 'Saturday, December 19',
  timeLabel: '10 AM to 12 PM',
  startsAt: '2026-12-19T10:00:00-06:00',
  endsAt: '2026-12-19T12:00:00-06:00',
  rsvpCloses: '2026-12-19T18:00:00Z',
  consentVersion: 'open-house-rsvp-2026-12-05',
  endpoint: '/api/open-house-rsvp'
});

// Optional questions on the sign-up form (owner request December 5, 2026), so follow-up can match what each
// person cares about. They are goals, not symptoms: tap-to-pick only, no free text, and all can be skipped.
// Keys are what the endpoint stores; changing a key needs a matching change in the table CHECK constraints.
export const openHouseQuestions = Object.freeze({
  goals: {
    prompt: 'If you could change one thing about how you feel, what would it be?',
    hint: 'Optional. Pick any that fit.',
    options: [
      { key: 'energy', label: 'More energy' },
      { key: 'weight', label: 'Losing weight' },
      { key: 'sleep', label: 'Better sleep' },
      { key: 'recovery', label: 'Faster recovery' },
      { key: 'hair', label: 'Thinning hair' },
      { key: 'myself', label: 'Feeling like myself again' }
    ]
  },
  duration: {
    prompt: 'How long has that been on your mind?',
    options: [
      { key: 'weeks', label: 'A few weeks' },
      { key: 'months', label: 'A few months' },
      { key: 'year_plus', label: 'Over a year' }
    ]
  },
  barrier: {
    prompt: 'What has held you back so far?',
    options: [
      { key: 'where_to_start', label: 'Not sure where to start' },
      { key: 'cost', label: 'Cost' },
      { key: 'time', label: 'Time' },
      { key: 'tried', label: 'What I tried didn’t work' }
    ]
  }
});

export const openHousePage = Object.freeze({
  kind: 'openHouse',
  slug: '/open-house/',
  modified: '2026-12-05',
  navLabel: 'Open house',
  // Highlights the Merrillville item in the site navigation; the event is at the clinic.
  navParent: '/merrillville/',
  title: 'Open House, December 19: Free B12 Shots | Apex Wellness',
  description:
    'Apex Wellness open house in Merrillville on Saturday, December 19, 10 AM to 12 PM. Free vitamin B12 shots, clinic tours and a fitness Q&A. Reserve your spot.',
  eyebrow: 'Open house · Merrillville',
  h1: 'Free B12 shots at our open house.',
  h1Accent: 'open house.',
  intro:
    'Stop in, get a vitamin B12 shot on us, and meet the team at the new wellness clinic in Merrillville. Walk-ins are welcome. Reserving below helps us have a shot ready for you.',
  highlights: [
    'Free vitamin B12 shot, given by our clinical team',
    'Meet Shanon, our nurse practitioner, and Alex, our medical assistant',
    'Fitness Q&A with a local trainer',
    'Tour the clinic and our in-house lab'
  ],
  finePrint:
    'B12 shots are for adults 18 and older, after a brief screening by our nurse practitioner, while supplies last. One per person. A reservation holds your place in line; it is not a medical appointment.',
  form: {
    heading: 'Reserve your free shot.',
    guidance:
      'Takes under a minute. The three questions are optional and help us point you to the right person at the event. Please do not share medical details here. This form is not monitored for urgent concerns.',
    contactConsent:
      'Apex may email, call or text me about this open house, including a confirmation and a reminder. Message and data rates may apply.',
    updatesConsent:
      'Optional: also email me Apex news, events and offers. I can unsubscribe anytime.',
    submitLabel: 'Reserve my spot',
    successMessage:
      'You’re on the list. We’ll see you Saturday, December 19, between 10 AM and 12 PM at 8550 Broadway, Suite B. This is not a medical appointment.',
    closedMessage: `Sign-ups for this open house have closed. Call ${clinicPhone.display} with questions.`
  }
});
