import { bookingStatus, callForPricing, clinicPhone } from './clinic-facts.mjs';

// Owner-confirmed October 25 launch format. Online booking and clinic hours were
// owner-confirmed November 16; no clinical eligibility promise.
// An FAQ item with bookOnline: true gets the Book online link after its answer.
export const visitDetails = Object.freeze({
  format: 'In-person visits at launch',
  formatNote: 'Visits are in person in Merrillville. Telehealth is not offered.',
  locationPath: '/merrillville/',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=8550%20Broadway%2C%20Suite%20B%2C%20Merrillville%2C%20IN%2046410',
  quickAnswers: [
    { question: 'Where will visits take place?', answer: `At 8550 Broadway, Suite B, Merrillville, IN 46410. Visits are in person. ${bookingStatus}`, bookOnline: true },
    { question: 'Does Apex offer telehealth?', answer: 'No. Visits are in person.' },
    { question: 'What will care cost, and is insurance accepted?', answer: `Apex is cash-pay and does not take insurance. ${callForPricing.sentence}` }
  ],
  planningLinks: [
    { title: 'Costs and inclusions', body: 'Apex is cash-pay. See the $49 first-visit offer, and call for pricing on everything else.', href: '/pricing/', label: 'Review pricing details' },
    { title: 'Your first steps', body: 'Understand the process from opening updates to a possible appointment and evaluation.', href: '/how-it-works/', label: 'See how it works' },
    { title: 'Our Merrillville location', body: 'Find Suite B, open directions and read about the in-person visit format.', href: '/merrillville/', label: 'View location details' }
  ]
});

export const merrillvillePage = Object.freeze({
  slug: '/merrillville/', navLabel: 'Location', modified: '2026-12-24',
  title: 'Merrillville Location & In-Person Care | Apex Wellness',
  description: 'Apex Wellness is at 8550 Broadway, Suite B, Merrillville, IN 46410, half a mile south of US 30. Directions from nearby towns, free parking, hours and booking.',
  eyebrow: 'Our Merrillville location',
  h1: 'A local place to take your next step.',
  intro: 'Apex Wellness is open at 8550 Broadway, Suite B, in Merrillville, about half a mile south of US 30. Weight and metabolic care, men’s hormone health, women’s midlife care and hair-loss care are offered, with every visit in person.',
  heroImage: 'behindWindow',
  cta: { label: 'Book online', href: '/founding-patients/' },
  secondaryCta: { label: 'Open directions', href: visitDetails.directionsUrl },
  ctaNote: `${bookingStatus} Photo: setting up our Merrillville space, October 2026.`,
  sections: [
    { type: 'locationDetails', heading: 'Find Apex on Broadway.', eyebrow: '8550 Broadway · Suite B', body: 'Use the full address, including Suite B, when planning your trip. The clinic is on Broadway about half a mile south of the US 30 intersection, and there is a free parking lot on site.' },
    // Added December 24, 2026 (owner): real route detail for the towns people search from, on the one
    // location page. Distances and usual routes read from Google Maps directions on December 24, 2026
    // (town center to the clinic); minutes are the December 11 midday readings in nearbyDriveTimes.
    // Free on-site parking is owner-confirmed (December 2026). No new town pages.
    { type: 'options', heading: 'Getting here from nearby towns.', eyebrow: 'Directions', items: [
      { title: 'From Crown Point', body: 'About 5 miles and about 11 minutes. Most routes head north on Main Street or Broadway (State Road 53) and reach the clinic before US 30.' },
      { title: 'From Schererville', body: 'About 7 miles and about 15 minutes. Take US 30 east to Broadway, turn south, and the clinic is about half a mile down.' },
      { title: 'From Hobart', body: 'About 9 miles and about 18 minutes. The usual routes run west on 61st Avenue or on 81st Avenue (US 30), then south on Broadway.' },
      { title: 'From St. John', body: 'About 8 miles and about 19 minutes. The usual route runs east on 93rd Avenue to Broadway, then north to the clinic.' }
    ], note: 'Distances and usual routes are from Google Maps, checked December 2026, measured from each town center. Traffic and roadwork change, so check the live route before you leave.' },
    { type: 'detail', heading: 'One Merrillville location. Part of Northwest Indiana.', eyebrow: 'Our community', body: 'Our clinic is in Merrillville, with care intended for adults from Crown Point, Schererville, Munster, Dyer, St. John, Highland, Hobart and surrounding Northwest Indiana communities. These are nearby communities we hope to serve, not additional Apex locations.' },
    { type: 'linkCards', heading: 'Coming from a nearby town?', eyebrow: 'Plan the trip', items: [
      { title: 'From Munster', body: 'Start with the Calumet Avenue and US 30 connection, then check the live route to Suite B.', href: '/visit-from-munster/', label: 'Plan from Munster' },
      { title: 'From Crown Point', body: 'Find the right Broadway address and check driving or current transit information.', href: '/visit-from-crown-point/', label: 'Plan from Crown Point' },
      { title: 'From Schererville', body: 'Compare directions from the US 41/US 30 crossroads or downtown before you go.', href: '/visit-from-schererville/', label: 'Plan from Schererville' }
    ] },
    { type: 'linkCards', heading: 'Explore our care.', eyebrow: 'Four areas of care', items: [
      { title: 'Weight & metabolic care', body: 'Read about the approach to medical weight management.', href: '/weight-management/', label: 'Explore weight care' },
      { title: 'Men’s hormone health', body: 'Read about the approach to hormone evaluation.', href: '/mens-hormone-health/', label: 'Explore men’s care' },
      { title: 'Women’s midlife care', body: 'Read about care for perimenopause and menopause concerns.', href: '/womens-midlife-care/', label: 'Explore midlife care' },
      { title: 'Hair-loss care', body: 'Read about the evaluation of hair-loss concerns.', href: '/hair-loss-care/', label: 'Explore hair-loss care' }
    ] },
    { type: 'faq', heading: 'Before planning a visit', items: [
      { question: 'Is the clinic open for appointments or walk-ins?', answer: `Apex is open. ${bookingStatus} Walk-in visits have not been announced, so please book ahead or call ${clinicPhone.display}.`, bookOnline: true },
      { question: 'Is there parking at the clinic?', answer: 'Yes. There is a free parking lot on site.' },
      { question: 'Do I have to live in Merrillville to visit?', answer: 'No. Neighbors in Munster and elsewhere in Northwest Indiana are welcome too. Apex has one location at 8550 Broadway, Suite B, Merrillville; visits are in person there.' },
      visitDetails.quickAnswers[1],
      { question: 'Can I ask about the location or access?', answer: `Call ${clinicPhone.display} or email hello@apexwellnessnwi.com with a general location or accessibility question. Please keep medical details out of ordinary email.` },
      { question: 'Where can I find fees and visit details?', answer: `${callForPricing.sentence} The How It Works page explains the visit process. ${bookingStatus}`, bookOnline: true }
    ] }
  ]
});

// Typical midday drive times to 8550 Broadway, read from Google Maps directions on Friday December 11, 2026
// (town center to the clinic, fastest route). Shown as "about N minutes" with a prompt to check the live route.
export const nearbyDriveTimes = Object.freeze({
  checked: 'December 2026',
  rows: Object.freeze([
    { town: 'Crown Point', minutes: 11, href: '/visit-from-crown-point/' },
    { town: 'Schererville', minutes: 15, href: '/visit-from-schererville/' },
    { town: 'Hobart', minutes: 18 },
    { town: 'St. John', minutes: 19 },
    { town: 'Griffith', minutes: 22 },
    { town: 'Highland', minutes: 23 },
    { town: 'Munster', minutes: 25, href: '/visit-from-munster/' },
  ]),
});
