import { clinicPhone } from './clinic-facts.mjs';
// Route orientation checked October 27, 2026 against the towns' road maps and
// GPTC's route listing. These pages do not promise a route, travel time, parking,
// transit stop at Apex, appointment, or additional clinic location.
// An FAQ item with bookOnline: true gets the Book online link after its answer.
const destination = '8550 Broadway, Suite B, Merrillville, IN 46410';
const directionsFrom = (origin) =>
  `https://www.google.com/maps/dir/?${new URLSearchParams({ api: '1', origin, destination })}`;

const bookingPage = Object.freeze({ label: 'Book online', href: '/founding-patients/' });

export const nearbyVisitPages = Object.freeze({
  munster: Object.freeze({
    slug: '/visit-from-munster/', navLabel: 'From Munster', modified: '2026-11-16',
    title: 'From Munster to Apex Wellness in Merrillville | Visit Details',
    description: 'Coming from Munster? Apex Wellness has one in-person clinic in Merrillville. Save the Suite B address, check your route and book online.',
    eyebrow: 'For Munster neighbors',
    h1: 'From Munster, find us in Merrillville.',
    intro: 'Apex Wellness offers in-person visits at 8550 Broadway, Suite B, in Merrillville. If you live or work in Munster, that is the one Apex location to save. Online booking is open.',
    heroImage: 'behindPosters',
    cta: bookingPage,
    secondaryCta: { label: 'Directions from Munster', href: directionsFrom('Munster, IN') },
    ctaNote: 'Now open. Photo: posters in the Apex Merrillville windows, October 2026.',
    sections: [
      { type: 'detail', eyebrow: 'A Munster starting point', heading: 'Use your own address for the last mile.', body: 'Calumet Avenue connects Munster to the US 30 corridor, which continues toward Merrillville. Your best route depends on where in Munster you start and current road conditions. The directions button opens a live route from Munster to the exact Suite B address; enter your own starting address for a route that fits your trip.' },
      { type: 'linkCards', eyebrow: 'Before a future visit', heading: 'Keep the useful details together.', items: [
        { title: 'Check the drive', body: 'Start with Munster, then replace the map origin with your actual address. No townwide drive time is promised.', href: directionsFrom('Munster, IN'), label: 'Open live directions' },
        { title: 'Considering transit?', body: 'Check current GPTC routes and the final part of the trip yourself. Apex has not verified a direct Munster-to-Suite B connection.', href: 'https://gptcbus.com/routes/', label: 'Check GPTC routes' },
        { title: 'One clinic address', body: 'See the Merrillville location, clinic hours, in-person format and what Apex still needs to confirm before visits begin.', href: '/merrillville/', label: 'See our location' }
      ] },
      { type: 'faq', heading: 'Questions from Munster', items: [
        { question: 'Does Apex have a Munster office?', answer: 'No. Apex has one clinic at 8550 Broadway, Suite B, Merrillville, IN 46410. This page helps Munster visitors plan for that location.' },
        { question: 'Can I reserve a visit from this page?', answer: `Yes. Online booking is open, or call ${clinicPhone.display}.`, bookOnline: true }
      ] }
    ]
  }),
  crownPoint: Object.freeze({
    slug: '/visit-from-crown-point/', navLabel: 'From Crown Point', modified: '2026-12-24',
    title: 'From Crown Point to Apex Wellness | Merrillville Visit Details',
    description: 'From Crown Point, Apex Wellness is about 5 miles north at 8550 Broadway, Suite B, Merrillville. Typical drive, route, free parking and transit notes.',
    eyebrow: 'For Crown Point neighbors',
    h1: 'Crown Point to Apex: find the right Broadway address.',
    intro: 'Broadway runs through Crown Point and toward Merrillville. Apex has one clinic farther north at 8550 Broadway, Suite B, Merrillville. Save the full address before your visit. Online booking is open.',
    heroImage: 'behindWindow',
    cta: bookingPage,
    secondaryCta: { label: 'Directions from Crown Point', href: directionsFrom('Crown Point, IN') },
    ctaNote: 'Now open. Directions are for planning, not a booked visit. Photo: Shahab setting up the Apex storefront in Merrillville, October 2026.',
    sections: [
      { type: 'detail', eyebrow: 'The Broadway connection', heading: 'One road name, one Apex address.', body: 'Crown Point’s street map labels Broadway/State Road 53. Apex’s clinic is on Broadway in Merrillville, so the town name and Suite B matter when you enter directions. From the courthouse square the clinic is about 5 miles north, a drive of about 11 minutes at midday, usually along Main Street or Broadway. It sits about half a mile before US 30, and there is a free parking lot on site. Check the live route for your own starting point and any roadwork.' },
      { type: 'linkCards', eyebrow: 'Drive or transit', heading: 'Choose the trip you can verify.', items: [
        { title: 'Driving from Crown Point', body: 'Open current directions to the exact Merrillville address, then replace the suggested origin with your own starting point.', href: directionsFrom('Crown Point, IN'), label: 'Open live directions' },
        { title: 'Checking the Broadway bus', body: 'GPTC lists Broadway Metro Express service through Crown Point and Merrillville. Confirm the current schedule, nearest stop and final walking route; Apex has not verified a stop at Suite B.', href: 'https://gptcbus.com/routes/', label: 'Check GPTC service' },
        { title: 'The actual clinic', body: 'See the one Merrillville location, clinic hours, parking and directions from other nearby towns.', href: '/merrillville/', label: 'See our location' }
      ] },
      { type: 'faq', heading: 'Questions from Crown Point', items: [
        { question: 'Is Apex located in Crown Point?', answer: 'No. Apex has one clinic at 8550 Broadway, Suite B, Merrillville, IN 46410. This page is for people coming from Crown Point.' },
        { question: 'Will the Broadway bus drop me at the clinic?', answer: 'We have not verified a stop or accessible final walk at Suite B. Check GPTC’s current route information before planning a transit trip, or call us and we will help you plan your arrival.' },
        { question: 'How far is Apex from Crown Point?', answer: 'About 5 miles from the courthouse square, a drive of about 11 minutes at midday. There is a free parking lot at the clinic.' }
      ] }
    ]
  }),
  schererville: Object.freeze({
    slug: '/visit-from-schererville/', navLabel: 'From Schererville', modified: '2026-12-24',
    title: 'From Schererville to Apex Wellness | Merrillville Location',
    description: 'Starting in Schererville? Compare live routes from the US 41/US 30 crossroads or downtown to Apex Wellness at its one Merrillville clinic.',
    eyebrow: 'For Schererville neighbors',
    h1: 'Coming from Schererville? Start where you are.',
    intro: 'A route from the US 41/US 30 crossroads may look different from one starting in downtown Schererville. Both lead to the same Apex clinic at 8550 Broadway, Suite B, Merrillville. Use a live map before traveling. Online booking is open.',
    heroImage: 'behindPosters',
    cta: bookingPage,
    secondaryCta: { label: 'Directions from Schererville', href: directionsFrom('Schererville, IN') },
    ctaNote: 'Now open. Photo: posters in the Apex Merrillville windows, October 2026.',
    sections: [
      { type: 'detail', eyebrow: 'Two starting points', heading: 'Pick the route that fits your part of town.', body: 'Schererville’s US 41/US 30 crossroads connects with US 30 toward Merrillville. From the center of town the clinic is about 7 miles away, a drive of about 15 minutes at midday: east on US 30 to Broadway, then about half a mile south. There is a free parking lot on site. Downtown near Town Hall is a different starting point, so open the example closest to you, enter your own address and check current conditions.' },
      { type: 'linkCards', eyebrow: 'Compare live directions', heading: 'Start with a place you recognize.', items: [
        { title: 'US 41 and US 30 crossroads', body: 'Use this familiar Schererville junction as a map origin and adjust it to your actual location.', href: directionsFrom('US 41 and US 30, Schererville, IN'), label: 'Open crossroads route' },
        { title: 'Downtown near Town Hall', body: 'Start near 10 E Joliet Street in Schererville, then adjust the map origin before you travel.', href: directionsFrom('10 E Joliet St, Schererville, IN'), label: 'Open downtown route' },
        { title: 'Where the trip ends', body: 'Apex has one Merrillville office, not a Schererville branch. See the address and hours.', href: '/merrillville/', label: 'See our location' }
      ] },
      { type: 'faq', heading: 'Questions from Schererville', items: [
        { question: 'Is there an Apex office at the US 41/US 30 crossroads?', answer: 'No. The crossroads is only a suggested starting point for directions. Apex’s one office is at 8550 Broadway, Suite B, Merrillville, IN 46410.' },
        { question: 'How long will it take to get there?', answer: 'About 15 minutes at midday from the center of Schererville, which is about 7 miles. Your own time depends on where you start and on traffic, so use the live directions above.' }
      ] }
    ]
  })
});
