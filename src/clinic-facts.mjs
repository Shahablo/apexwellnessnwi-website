// Owner-confirmed November 16, 2026. One place for the booking, hours and offer
// facts that several pages repeat. Pexy (src/assets/site-help.mjs) cannot import
// modules, so its copies are checked against this file in tests/site-help.test.mjs.
// Public phone number: every page, call button, schema entry and email reads it from here.
// Owner direction (December 9, 2026): the public number is the practice line (219) 525-5100, switched at
// 11 AM when call forwarding was set up so calls reach someone when the front desk is away. It replaces the
// Google Voice line (219) 207-2456 (public December 2 to 9, 2026), which stays active for printed materials.
// The copy says "Call", not "Call or text", until the owner confirms texts to this line are answered.
// Pexy keeps its own copy in src/assets/site-help.mjs (it cannot import modules);
// tests/site-help.test.mjs checks that the two match.
export const clinicPhone = Object.freeze({
  display: '(219) 525-5100',
  dashed: '219-525-5100',
  href: 'tel:+12195255100',
  e164: '+12195255100',
  callOrText: 'Call'
});

// Owner direction (December 2, 2026): prices are not posted and nothing says pricing is "coming". Pages say
// "Call for pricing" with the clinic phone. The $49 grand-opening offer is the one price the site shows.
export const callForPricing = Object.freeze({
  label: 'Call for pricing',
  sentence: `Call ${clinicPhone.display} for pricing.`
});

export const openingDay = Object.freeze({ date: '2026-11-20', label: 'Friday, November 20, 2026' });

// The clinic opened on November 20, 2026 and is open now.
export const bookingStatus = 'Online booking is open.';

// Dated note for launch-era articles written before the clinic opened (added November 23, 2026).
export const nowOpenNote = Object.freeze({
  text: 'Update, November 23, 2026: Apex Wellness is now open at 8550 Broadway, Suite B, Merrillville.',
  linkLabel: 'Book online',
  href: '/founding-patients/'
});

// Dated note for the articles written about the Launch List. The signup left the website on November 16, 2026.
export const launchListClosedNote = Object.freeze({
  text: `Update, November 16, 2026: the Launch List is closed to new signups. ${bookingStatus}`,
  linkLabel: 'Book online',
  href: '/founding-patients/'
});

export const clinicHours = Object.freeze({
  heading: 'Hours',
  rows: Object.freeze([
    Object.freeze({ days: Object.freeze(['Wednesday', 'Thursday', 'Friday']), label: 'Wednesday, Thursday and Friday', opens: '11:00', closes: '17:00', hours: '11 a.m. to 5 p.m.' }),
    Object.freeze({ days: Object.freeze(['Saturday']), label: 'Saturday', opens: '09:00', closes: '13:00', hours: '9 a.m. to 1 p.m.' })
  ]),
  closed: 'Closed Sunday through Tuesday.',
  holiday: Object.freeze({ date: '2026-11-26', note: 'Closed Thanksgiving Day, November 26.' }),
  sentence: 'Hours: Wednesday, Thursday and Friday, 11 a.m. to 5 p.m. Saturday, 9 a.m. to 1 p.m. Closed Sunday through Tuesday. Closed Thanksgiving Day, November 26.'
});

// The fine print is the reviewed offer wording. Do not list the labs or call the offer anything but $49.
export const grandOpeningOffer = Object.freeze({
  headline: 'Grand opening: $49 for labs and your first visit',
  limit: 'First 50 appointments scheduled.',
  finePrint: '$49 covers your first visit and the promotional labs. Labs as clinically appropriate. One per person. First 50 appointments scheduled. Additional testing or treatment is separate. Appointments subject to availability.'
});
