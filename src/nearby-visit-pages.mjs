import { clinicPhone } from './clinic-facts.mjs';
// Town pages for people driving to the one Merrillville clinic.
//
// December 24, 2026 (owner): build town-specific pages out to about 15 miles, as needed. This
// supersedes the December 11 direction to keep one service-area block and no further town pages.
// Every page must carry facts that are true only of that town: its distance, its usual roads and
// its drive time. No page claims an office, a stop or a service in the town itself.
// Later the same day he asked for the remaining towns (Hebron, Lowell, Portage, Hammond) and for the
// pages to do more for search: headlines and first sentences now name the care and the town.
// East Chicago was read (21 to 22 miles by road) and left out as too far.
//
// Sources. Distances and "via" roads: Google Maps driving directions, town center to
// 8550 Broadway Ste B, read December 24, 2026 with departure set to a weekday at noon
// (Tuesday January 12, 2027), which is also where the "typical midday" ranges come from.
// Single "about N minutes at midday" figures are the December 11 readings in nearbyDriveTimes.
// The last stretch (US 30 and Broadway to the clinic, 0.6 mile south) was read the same day.
// Free on-site parking is owner-confirmed. Transit: GPTC route listing checked October 27, 2026;
// Apex has not verified a stop at Suite B.
// An FAQ item with bookOnline: true gets the Book online link after its answer.
const destination = '8550 Broadway, Suite B, Merrillville, IN 46410';
const directionsFrom = (origin) =>
  `https://www.google.com/maps/dir/?${new URLSearchParams({ api: '1', origin, destination })}`;

const bookingPage = Object.freeze({ label: 'Book online', href: '/founding-patients/' });

const heroNotes = Object.freeze({
  behindPosters: 'Now open. Photo: posters in the Apex Merrillville windows, October 2026.',
  behindWindow: 'Now open. Photo: Shahab setting up the Apex storefront in Merrillville, October 2026.'
});

// Care links for town pages. Card titles use the names in the live care page titles (the words
// people search); bodies stay descriptive. No medicine names, prices or outcomes belong here.
// Peptide therapy is left off on purpose while the LegitScript application is open.
const careSection = (town) => Object.freeze({ type: 'linkCards', eyebrow: 'At the Merrillville clinic', heading: `Care you can drive to from ${town}.`, items: [
  { title: 'Medical weight loss', body: 'Read about the approach to medical weight management.', href: '/weight-management/', label: 'Explore weight care' },
  { title: 'Low testosterone evaluation and TRT', body: 'Read about the approach to hormone evaluation for men.', href: '/mens-hormone-health/', label: 'Explore men’s care' },
  { title: 'Menopause and midlife care', body: 'Read about care for perimenopause and menopause concerns.', href: '/womens-midlife-care/', label: 'Explore midlife care' },
  { title: 'Women’s hormone replacement therapy', body: 'Read about women’s hormone replacement therapy and how a visit works.', href: '/womens-hormone-replacement-therapy/', label: 'Explore women’s HRT' },
  { title: 'Hair-loss care', body: 'Read about the evaluation of hair-loss concerns.', href: '/hair-loss-care/', label: 'Explore hair-loss care' }
] });

// One sentence that says what the clinic offers, ahead of each town's own details.
const servicesLead = 'Apex Wellness offers in-person medical weight loss, hormone care for men and women, and hair-loss care at one clinic in Merrillville.';

const noOffice = (town) => ({ question: `Does Apex have a ${town} office?`, answer: `No. Apex has one clinic at ${destination}. This page is for people coming from ${town}.` });

// Pages added December 24, 2026. They sit under Location in the navigation (navParent) so the
// footer does not grow a link for every town.
const townPage = ({ town, slug, miles, summary, title, description, h1, intro, heroImage = 'behindPosters', route, cards = [], faq }) => Object.freeze({
  slug, town, miles, summary, navLabel: `From ${town}`, navParent: '/merrillville/', modified: '2026-12-24',
  title, description,
  eyebrow: `For ${town} neighbors`,
  h1, intro: `${servicesLead} ${intro}`, heroImage,
  cta: bookingPage,
  secondaryCta: { label: `Directions from ${town}`, href: directionsFrom(`${town}, IN`) },
  ctaNote: heroNotes[heroImage],
  sections: [
    { type: 'detail', ...route },
    { type: 'linkCards', eyebrow: 'Plan the trip', heading: `Before you leave ${town}.`, items: [
      { title: `Driving from ${town}`, body: 'Open current directions to the exact Suite B address, then swap in your own starting point.', href: directionsFrom(`${town}, IN`), label: 'Open live directions' },
      ...cards,
      { title: 'The clinic itself', body: 'Address, hours, parking and directions from other nearby towns.', href: '/merrillville/', label: 'See our location' }
    ] },
    careSection(town),
    { type: 'faq', heading: `Questions from ${town}`, items: [noOffice(town), ...faq] }
  ]
});

export const nearbyVisitPages = Object.freeze({
  munster: Object.freeze({
    slug: '/visit-from-munster/', town: 'Munster', miles: 15, navLabel: 'From Munster', modified: '2026-12-24',
    summary: 'About 15 miles and about 25 minutes. Calumet Avenue and US 30, or the Borman Expressway and I-65.',
    title: 'Weight Loss & Hormone Care Near Munster, IN | Apex Wellness',
    description: 'From Munster, Apex Wellness is about 15 miles by Calumet Avenue and US 30, at 8550 Broadway, Suite B, Merrillville. In-person weight and hormone care.',
    eyebrow: 'For Munster neighbors',
    h1: 'Weight loss and hormone care near Munster, 15 miles by Calumet Avenue and US 30.',
    intro: `${servicesLead} The address is 8550 Broadway, Suite B. If you live or work in Munster, that is the one Apex location to save. Online booking is open.`,
    heroImage: 'behindPosters',
    cta: bookingPage,
    secondaryCta: { label: 'Directions from Munster', href: directionsFrom('Munster, IN') },
    ctaNote: heroNotes.behindPosters,
    sections: [
      { type: 'detail', eyebrow: 'A Munster starting point', heading: 'Surface streets or the expressway.', body: 'Calumet Avenue connects Munster to the US 30 corridor, which continues toward Merrillville. From the center of Munster that route is about 15 miles, and the clinic is about half a mile south of US 30 on Broadway. Google Maps also shows an expressway route, the Borman (I-80/94) east and I-65 south, which is about 19 miles and can be quicker when US 30 is busy. At midday the drive is about 25 minutes. There is a free parking lot on site. Enter your own starting address for a route that fits your trip.' },
      { type: 'linkCards', eyebrow: 'Plan the trip', heading: 'Keep the useful details together.', items: [
        { title: 'Check the drive', body: 'Start with Munster, then replace the map origin with your actual address.', href: directionsFrom('Munster, IN'), label: 'Open live directions' },
        { title: 'Considering transit?', body: 'Check current GPTC routes and the final part of the trip yourself. Apex has not verified a direct Munster-to-Suite B connection.', href: 'https://gptcbus.com/routes/', label: 'Check GPTC routes' },
        { title: 'One clinic address', body: 'See the Merrillville location, clinic hours, parking and directions from other nearby towns.', href: '/merrillville/', label: 'See our location' }
      ] },
      careSection('Munster'),
      { type: 'faq', heading: 'Questions from Munster', items: [
        { question: 'Does Apex have a Munster office?', answer: 'No. Apex has one clinic at 8550 Broadway, Suite B, Merrillville, IN 46410. This page helps Munster visitors plan for that location.' },
        { question: 'Which way is faster from Munster, US 30 or the expressway?', answer: 'It depends on traffic. For a weekday at noon, Google Maps shows the expressway route at a typical 22 to 40 minutes and the Calumet Avenue and US 30 route at 26 minutes to an hour. Check the live route before you leave.' },
        { question: 'Can I reserve a visit from this page?', answer: `Yes. Online booking is open, or call ${clinicPhone.display}.`, bookOnline: true }
      ] }
    ]
  }),
  crownPoint: Object.freeze({
    slug: '/visit-from-crown-point/', town: 'Crown Point', miles: 5, navLabel: 'From Crown Point', modified: '2026-12-24',
    summary: 'About 5 miles and about 11 minutes. Most routes head north on Main Street or Broadway and reach the clinic before US 30.',
    title: 'Weight Loss & Hormone Care Near Crown Point, IN | Apex Wellness',
    description: 'From Crown Point, Apex Wellness is about 5 miles north at 8550 Broadway, Suite B, Merrillville. Typical drive, route, free parking and transit notes.',
    eyebrow: 'For Crown Point neighbors',
    h1: 'Weight loss and hormone care near Crown Point, 5 miles up Broadway.',
    intro: `${servicesLead} Broadway runs through Crown Point and on toward Merrillville, and the clinic is farther north on it at 8550 Broadway, Suite B. Save the full address before your visit. Online booking is open.`,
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
      careSection('Crown Point'),
      { type: 'faq', heading: 'Questions from Crown Point', items: [
        { question: 'Is Apex located in Crown Point?', answer: 'No. Apex has one clinic at 8550 Broadway, Suite B, Merrillville, IN 46410. This page is for people coming from Crown Point.' },
        { question: 'Will the Broadway bus drop me at the clinic?', answer: 'We have not verified a stop or accessible final walk at Suite B. Check GPTC’s current route information before planning a transit trip, or call us and we will help you plan your arrival.' },
        { question: 'How far is Apex from Crown Point?', answer: 'About 5 miles from the courthouse square, a drive of about 11 minutes at midday. There is a free parking lot at the clinic.' }
      ] }
    ]
  }),
  schererville: Object.freeze({
    slug: '/visit-from-schererville/', town: 'Schererville', miles: 7, navLabel: 'From Schererville', modified: '2026-12-24',
    summary: 'About 7 miles and about 15 minutes. US 30 east to Broadway, then about half a mile south.',
    title: 'Weight Loss & Hormone Care Near Schererville, IN | Apex Wellness',
    description: 'Starting in Schererville? Compare live routes from the US 41/US 30 crossroads or downtown to Apex Wellness at its one Merrillville clinic.',
    eyebrow: 'For Schererville neighbors',
    h1: 'Weight loss and hormone care near Schererville, 7 miles east on US 30.',
    intro: `${servicesLead} A route from the US 41/US 30 crossroads may look different from one starting in downtown Schererville. Both lead to the same clinic at 8550 Broadway, Suite B. Online booking is open.`,
    heroImage: 'behindPosters',
    cta: bookingPage,
    secondaryCta: { label: 'Directions from Schererville', href: directionsFrom('Schererville, IN') },
    ctaNote: heroNotes.behindPosters,
    sections: [
      { type: 'detail', eyebrow: 'Two starting points', heading: 'Pick the route that fits your part of town.', body: 'Schererville’s US 41/US 30 crossroads connects with US 30 toward Merrillville. From the center of town the clinic is about 7 miles away, a drive of about 15 minutes at midday: east on US 30 to Broadway, then about half a mile south. There is a free parking lot on site. Downtown near Town Hall is a different starting point, so open the example closest to you, enter your own address and check current conditions.' },
      { type: 'linkCards', eyebrow: 'Compare live directions', heading: 'Start with a place you recognize.', items: [
        { title: 'US 41 and US 30 crossroads', body: 'Use this familiar Schererville junction as a map origin and adjust it to your actual location.', href: directionsFrom('US 41 and US 30, Schererville, IN'), label: 'Open crossroads route' },
        { title: 'Downtown near Town Hall', body: 'Start near 10 E Joliet Street in Schererville, then adjust the map origin before you travel.', href: directionsFrom('10 E Joliet St, Schererville, IN'), label: 'Open downtown route' },
        { title: 'Where the trip ends', body: 'Apex has one Merrillville office, not a Schererville branch. See the address and hours.', href: '/merrillville/', label: 'See our location' }
      ] },
      careSection('Schererville'),
      { type: 'faq', heading: 'Questions from Schererville', items: [
        { question: 'Is there an Apex office at the US 41/US 30 crossroads?', answer: 'No. The crossroads is only a suggested starting point for directions. Apex’s one office is at 8550 Broadway, Suite B, Merrillville, IN 46410.' },
        { question: 'How long will it take to get there?', answer: 'About 15 minutes at midday from the center of Schererville, which is about 7 miles. Your own time depends on where you start and on traffic, so use the live directions above.' }
      ] }
    ]
  }),
  winfield: townPage({
    town: 'Winfield', slug: '/visit-from-winfield/', miles: 8,
    summary: 'About 8 miles. 109th and 101st Avenues west to Broadway, then north. No US 30.',
    title: 'Weight Loss & Hormone Care Near Winfield, IN | Apex Wellness',
    description: 'Apex Wellness is about 8 miles from Winfield by 109th and 101st Avenues, at 8550 Broadway, Suite B, Merrillville. In-person weight and hormone care.',
    h1: 'Weight loss and hormone care near Winfield, 8 miles northwest.',
    intro: 'The address is 8550 Broadway, Suite B. From Winfield it is a short drive on avenues you already use, with no highway needed. Online booking is open.',
    heroImage: 'behindWindow',
    route: { eyebrow: 'The avenue route', heading: 'West on 109th, then up Broadway.', body: 'From the center of Winfield, the usual route heads west on 109th Avenue and 101st Avenue to Broadway, then north to the clinic: about 8 miles. For a weekday at noon, Google Maps shows a typical drive of 12 to 20 minutes. This route comes up from the south, so it does not use US 30. A second route takes 109th Avenue to I-65 north and is about 9 miles. There is a free parking lot on site.' },
    faq: [
      { question: 'How far is Apex from Winfield?', answer: 'About 8 miles from the center of Winfield. Google Maps shows a typical weekday midday drive of 12 to 20 minutes (checked December 2026). There is a free parking lot at the clinic.' },
      { question: 'Do I have to drive on US 30 to get there?', answer: 'No. The usual route from Winfield reaches Broadway from the south, and the clinic is about half a mile south of US 30.' }
    ]
  }),
  stJohn: townPage({
    town: 'St. John', slug: '/visit-from-st-john/', miles: 8,
    summary: 'About 8 miles and about 19 minutes. 93rd Avenue east to Broadway, then north.',
    title: 'Weight Loss & Hormone Care Near St. John, IN | Apex Wellness',
    description: 'From St. John, Apex Wellness is about 8 miles east on 93rd Avenue, at 8550 Broadway, Suite B, Merrillville. In-person weight, hormone and hair-loss care.',
    h1: 'Weight loss and hormone care near St. John, 8 miles east on 93rd Avenue.',
    intro: 'The address is 8550 Broadway, Suite B, about 8 miles from the center of St. John. The usual drive stays on 93rd Avenue most of the way. Online booking is open.',
    route: { eyebrow: 'The 93rd Avenue route', heading: 'One long avenue, one turn.', body: 'From the center of St. John, the usual route runs east on 93rd Avenue to Broadway, then north to the clinic: about 8 miles and about 19 minutes at midday. It stays south of US 30 the whole way. Google Maps also shows routes along US 30 or 101st Avenue, both closer to 10 miles. There is a free parking lot on site.' },
    faq: [
      { question: 'How far is Apex from St. John?', answer: 'About 8 miles from the center of St. John, a drive of about 19 minutes at midday. There is a free parking lot at the clinic.' },
      { question: 'Should I take US 30 from St. John?', answer: 'You do not need to. The 93rd Avenue route is shorter, about 8 miles against about 10, and the clinic is south of US 30. Check the live route for your own address.' }
    ]
  }),
  hobart: townPage({
    town: 'Hobart', slug: '/visit-from-hobart/', miles: 9,
    summary: 'About 9 miles and about 18 minutes. 61st Avenue or US 30 west, then south on Broadway.',
    title: 'Weight Loss & Hormone Care Near Hobart, IN | Apex Wellness',
    description: 'Apex Wellness is about 9 miles from Hobart at 8550 Broadway, Suite B, Merrillville. In-person weight, hormone and hair-loss care. Route, drive and parking.',
    h1: 'Weight loss and hormone care near Hobart, 9 miles by 61st Avenue.',
    intro: 'The address is 8550 Broadway, Suite B. From downtown Hobart that is about 9 miles southwest, and most of the drive is one road. Online booking is open.',
    route: { eyebrow: 'The 61st Avenue route', heading: 'Two ways across, one turn onto Broadway.', body: 'From the center of Hobart, Google Maps usually sends drivers west on 61st Avenue to Broadway, then south past US 30 to the clinic: about 9 miles and about 18 minutes at midday. The other common route takes US 30 (81st Avenue) west and turns south on Broadway for the last half mile. It is about the same distance and slows down more when US 30 is busy. There is a free parking lot on site.' },
    faq: [
      { question: 'How far is Apex from Hobart?', answer: 'About 9 miles from the center of Hobart, a drive of about 18 minutes at midday. There is a free parking lot at the clinic.' },
      { question: '61st Avenue or US 30?', answer: 'Both are about 9 miles. For a weekday at noon, Google Maps shows a typical 16 to 26 minutes by 61st Avenue and 16 to 35 by US 30, so 61st Avenue is the steadier choice. Check the live route before you leave.' }
    ]
  }),
  griffith: townPage({
    town: 'Griffith', slug: '/visit-from-griffith/', miles: 9,
    summary: 'About 9 miles and about 22 minutes. South to US 30, then east to Broadway.',
    title: 'Weight Loss & Hormone Care Near Griffith, IN | Apex Wellness',
    description: 'Apex Wellness is about 9 miles from Griffith, just south of US 30 at 8550 Broadway, Suite B, Merrillville. In-person weight, hormone and hair-loss care.',
    h1: 'Weight loss and hormone care near Griffith, 9 miles by US 30.',
    intro: 'The address is 8550 Broadway, Suite B, about 9 miles southeast of downtown Griffith. Online booking is open.',
    heroImage: 'behindWindow',
    route: { eyebrow: 'The US 30 route', heading: 'South, then east, then half a mile.', body: 'From downtown Griffith, the usual route heads south to US 30 and then east to Broadway, where the clinic is about half a mile south: about 9 miles and about 22 minutes at midday. Google Maps also shows a second route of nearly the same length by way of Hendricks Street. US 30 traffic makes the biggest difference to this trip, so check the live route before you leave. There is a free parking lot on site.' },
    faq: [
      { question: 'How far is Apex from Griffith?', answer: 'About 9 miles from downtown Griffith, a drive of about 22 minutes at midday. There is a free parking lot at the clinic.' }
    ]
  }),
  dyer: townPage({
    town: 'Dyer', slug: '/visit-from-dyer/', miles: 10,
    summary: 'About 10 miles. US 30 east nearly the whole way, then half a mile south on Broadway.',
    title: 'Weight Loss & Hormone Care Near Dyer, IN | Apex Wellness',
    description: 'From Dyer, Apex Wellness is about 10 miles east on US 30, at 8550 Broadway, Suite B, Merrillville. In-person weight, hormone and hair-loss care.',
    h1: 'Weight loss and hormone care near Dyer, 10 miles east on US 30.',
    intro: 'Dyer sits on US 30 at the Illinois line, and the clinic is just off the same highway, at 8550 Broadway, Suite B. Online booking is open.',
    route: { eyebrow: 'The US 30 route', heading: 'East on 30, south on Broadway.', body: 'From the center of Dyer, the usual route follows US 30 east through Schererville to Broadway, then turns south for about half a mile: about 10 miles in all. For a weekday at noon, Google Maps shows a typical drive of 18 to 40 minutes, and the spread is US 30 traffic. A second route by way of 93rd Avenue is about 14 miles. There is a free parking lot on site.' },
    faq: [
      { question: 'How far is Apex from Dyer?', answer: 'About 10 miles from the center of Dyer. Google Maps shows a typical weekday midday drive of 18 to 40 minutes, depending on US 30 traffic (checked December 2026). There is a free parking lot at the clinic.' }
    ]
  }),
  highland: townPage({
    town: 'Highland', slug: '/visit-from-highland/', miles: 12,
    summary: 'About 12 miles and about 23 minutes. US 30, or the Borman Expressway and I-65.',
    title: 'Weight Loss & Hormone Care Near Highland, IN | Apex Wellness',
    description: 'From Highland, Apex Wellness is about 12 miles by US 30 or 16 by expressway, at 8550 Broadway, Suite B, Merrillville. In-person weight and hormone care.',
    h1: 'Weight loss and hormone care near Highland, 12 miles by US 30.',
    intro: 'The address is 8550 Broadway, Suite B. From downtown Highland there are two reasonable ways to reach it, US 30 or the expressway. Online booking is open.',
    heroImage: 'behindWindow',
    route: { eyebrow: 'Two routes', heading: 'Shorter by US 30, sometimes quicker by expressway.', body: 'The shorter route, about 12 miles, heads south from downtown Highland to US 30 and then east to Broadway, where the clinic is about half a mile south. The longer one, about 16 miles, takes the Borman Expressway (I-80/94) east and I-65 south into Merrillville. At midday the drive is about 23 minutes. There is a free parking lot on site.' },
    faq: [
      { question: 'How far is Apex from Highland?', answer: 'About 12 miles from downtown Highland by US 30, a drive of about 23 minutes at midday. There is a free parking lot at the clinic.' },
      { question: 'Which is faster from Highland, US 30 or the expressway?', answer: 'It depends on traffic. For a weekday at noon, Google Maps shows a typical 22 to 45 minutes by US 30 and 20 to 40 by the expressway. Check the live route before you leave.' }
    ]
  }),
  gary: townPage({
    town: 'Gary', slug: '/visit-from-gary/', miles: 12,
    summary: 'About 12 miles from downtown. I-65 south, or the same Broadway the clinic is on.',
    title: 'Weight Loss & Hormone Care Near Gary, IN | Apex Wellness',
    description: 'From downtown Gary, Apex Wellness is about 12 miles south at 8550 Broadway, Suite B, Merrillville. In-person weight, hormone and hair-loss care.',
    h1: 'Weight loss and hormone care near Gary, on the same Broadway farther south.',
    intro: 'Broadway runs from downtown Gary south through Merrillville. The clinic is on it, at 8550 Broadway, Suite B, about half a mile south of US 30. Online booking is open.',
    route: { eyebrow: 'Broadway or I-65', heading: 'Same street, different town.', body: 'From downtown Gary, Google Maps usually suggests I-65 south to Merrillville and then Broadway for the last stretch: about 12 miles. For a weekday at noon it shows a typical drive of 14 to 24 minutes. Because the street name is the same, enter Merrillville and Suite B when you look up directions, so the map does not send you to a Gary address. Gary is a big city, so start the map from your own neighborhood. There is a free parking lot on site.' },
    cards: [
      { title: 'Starting in Miller?', body: 'The route from the east side of Gary is different from downtown. Use this as a starting point and change it to your own address.', href: directionsFrom('Miller Beach, Gary, IN'), label: 'Open Miller route' },
      { title: 'Checking the bus', body: 'GPTC is Gary’s public transit system. Check its current Broadway service, the nearest stop and the final walk; Apex has not verified a stop at Suite B.', href: 'https://gptcbus.com/routes/', label: 'Check GPTC routes' }
    ],
    faq: [
      { question: 'How far is Apex from Gary?', answer: 'About 12 miles from downtown Gary. Google Maps shows a typical weekday midday drive of 14 to 24 minutes (checked December 2026). There is a free parking lot at the clinic.' },
      { question: 'Is the clinic on the same Broadway as downtown Gary?', answer: 'Yes, the same street, but in Merrillville. The address is 8550 Broadway, Suite B, Merrillville, IN 46410, about half a mile south of US 30.' }
    ]
  }),
  lakeStation: townPage({
    town: 'Lake Station', slug: '/visit-from-lake-station/', miles: 12.5,
    summary: 'About 12.5 miles. I-65 south to Merrillville, then Broadway.',
    title: 'Weight Loss & Hormone Care Near Lake Station, IN | Apex Wellness',
    description: 'From Lake Station, Apex Wellness is about 12.5 miles by I-65 south, at 8550 Broadway, Suite B, Merrillville. In-person weight and hormone care.',
    h1: 'Weight loss and hormone care near Lake Station, 12.5 miles by I-65.',
    intro: 'The address is 8550 Broadway, Suite B. From Lake Station nearly all of the drive is interstate. Online booking is open.',
    heroImage: 'behindWindow',
    route: { eyebrow: 'The I-65 route', heading: 'Mostly interstate, then Broadway.', body: 'From the center of Lake Station, the usual route joins I-65 south to Merrillville and finishes on Broadway: about 12.5 miles. For a weekday at noon, Google Maps shows a typical drive of 16 to 24 minutes. A second route starts on Central Avenue before joining I-65 and is about 12 miles. There is a free parking lot on site.' },
    faq: [
      { question: 'How far is Apex from Lake Station?', answer: 'About 12.5 miles from the center of Lake Station. Google Maps shows a typical weekday midday drive of 16 to 24 minutes (checked December 2026). There is a free parking lot at the clinic.' }
    ]
  }),
  cedarLake: townPage({
    town: 'Cedar Lake', slug: '/visit-from-cedar-lake/', miles: 13,
    summary: 'About 13 miles. Cline Avenue north, then east to Broadway.',
    title: 'Weight Loss & Hormone Care Near Cedar Lake, IN | Apex Wellness',
    description: 'Apex Wellness is about 13 miles from Cedar Lake at 8550 Broadway, Suite B, Merrillville. In-person weight, hormone and hair-loss care. Route and parking.',
    h1: 'Weight loss and hormone care near Cedar Lake, 13 miles northeast.',
    intro: 'The address is 8550 Broadway, Suite B. From Cedar Lake the drive heads north and then east to Broadway. Online booking is open.',
    route: { eyebrow: 'The Cline Avenue route', heading: 'North first, then across to Broadway.', body: 'From the center of Cedar Lake, Google Maps usually starts north on Cline Avenue before crossing east to Broadway: about 13 miles. For a weekday at noon it shows a typical drive of 24 to 35 minutes. A second route of about 14 miles uses Broadway for more of the trip. Both end at 8550 Broadway, Suite B, where there is a free parking lot.' },
    faq: [
      { question: 'How far is Apex from Cedar Lake?', answer: 'About 13 miles from the center of Cedar Lake. Google Maps shows a typical weekday midday drive of 24 to 35 minutes (checked December 2026). There is a free parking lot at the clinic.' }
    ]
  }),
  valparaiso: townPage({
    town: 'Valparaiso', slug: '/visit-from-valparaiso/', miles: 15,
    summary: 'About 15 miles. US 30 west to Broadway, then half a mile south.',
    title: 'Weight Loss & Hormone Care Near Valparaiso, IN | Apex Wellness',
    description: 'From Valparaiso, Apex Wellness is about 15 miles west on US 30, at 8550 Broadway, Suite B, Merrillville. In-person weight, hormone and hair-loss care.',
    h1: 'Weight loss and hormone care near Valparaiso, 15 miles west on US 30.',
    intro: 'The address is 8550 Broadway, Suite B, about 15 miles west of downtown Valparaiso. Online booking is open.',
    route: { eyebrow: 'The US 30 route', heading: 'One highway, then one turn.', body: 'From downtown Valparaiso, the usual route follows US 30 west into Merrillville and turns south on Broadway for about half a mile: about 15 miles in all. For a weekday at noon, Google Maps shows a typical drive of 24 to 45 minutes, and the wide range is mostly US 30 traffic. If you are coming at a busy hour, check the live route first. There is a free parking lot on site.' },
    cards: [
      { title: 'Starting near the university?', body: 'Use Valparaiso University as a map origin, then change it to your own address.', href: directionsFrom('Valparaiso University, Valparaiso, IN'), label: 'Open campus route' }
    ],
    faq: [
      { question: 'How far is Apex from Valparaiso?', answer: 'About 15 miles from downtown Valparaiso. Google Maps shows a typical weekday midday drive of 24 to 45 minutes, depending on US 30 traffic (checked December 2026). There is a free parking lot at the clinic.' },
      { question: 'Is the clinic in Porter County?', answer: 'No. Apex is in Merrillville, in Lake County. Every visit is in person at 8550 Broadway, Suite B.' }
    ]
  }),
  hebron: townPage({
    town: 'Hebron', slug: '/visit-from-hebron/', miles: 15.3,
    summary: 'About 15 miles. US 231 to I-65 north, or US 231 and Broadway.',
    title: 'Weight Loss & Hormone Care Near Hebron, IN | Apex Wellness',
    description: 'From Hebron, Apex Wellness is about 15 miles by US 231 and I-65, at 8550 Broadway, Suite B, Merrillville. In-person weight, hormone and hair-loss care.',
    h1: 'Weight loss and hormone care near Hebron, 15 miles by US 231 and I-65.',
    intro: 'The address is 8550 Broadway, Suite B, northwest of Hebron. Online booking is open.',
    heroImage: 'behindWindow',
    route: { eyebrow: 'The US 231 route', heading: 'Interstate, or Broadway the whole way up.', body: 'From the center of Hebron, the usual route takes US 231 to I-65 north and comes into Merrillville, finishing with about half a mile on Broadway: about 15 miles. For a weekday at noon, Google Maps shows a typical drive of 18 to 28 minutes. A shorter route of about 13.5 miles follows US 231 and then Broadway north, with a typical 20 to 35 minutes. There is a free parking lot on site.' },
    faq: [
      { question: 'How far is Apex from Hebron?', answer: 'About 15 miles from the center of Hebron by I-65, or about 13.5 by Broadway. Google Maps shows a typical weekday midday drive of 18 to 28 minutes by interstate (checked December 2026). There is a free parking lot at the clinic.' }
    ]
  }),
  lowell: townPage({
    town: 'Lowell', slug: '/visit-from-lowell/', miles: 16.5,
    summary: 'About 16.5 miles. State Road 55 and Broadway north, or State Road 2 to I-65.',
    title: 'Weight Loss & Hormone Care Near Lowell, IN | Apex Wellness',
    description: 'From Lowell, Apex Wellness is about 16.5 miles north by State Road 55 and Broadway, at 8550 Broadway, Suite B, Merrillville. In-person weight and hormone care.',
    h1: 'Weight loss and hormone care near Lowell, 16.5 miles north.',
    intro: 'The address is 8550 Broadway, Suite B, about 16.5 miles north of Lowell. Online booking is open.',
    route: { eyebrow: 'Two routes north', heading: 'Shorter by Broadway, steadier by interstate.', body: 'From the center of Lowell there are two usual routes. The shorter one, about 16.5 miles, runs north on State Road 55 and then Broadway to the clinic. The longer one, about 20 miles, takes State Road 2 east to I-65 north. For a weekday at noon, Google Maps shows a typical 26 to 40 minutes by Broadway and 22 to 35 by the interstate. There is a free parking lot on site.' },
    faq: [
      { question: 'How far is Apex from Lowell?', answer: 'About 16.5 miles from the center of Lowell by State Road 55 and Broadway, or about 20 by I-65. Google Maps shows typical weekday midday drives of 22 to 40 minutes depending on the route (checked December 2026). There is a free parking lot at the clinic.' }
    ]
  }),
  portage: townPage({
    town: 'Portage', slug: '/visit-from-portage/', miles: 16.7,
    summary: 'About 17 miles. Mostly interstate, I-65 south to Merrillville, then Broadway.',
    title: 'Weight Loss & Hormone Care Near Portage, IN | Apex Wellness',
    description: 'From Portage, Apex Wellness is about 17 miles, mostly interstate, at 8550 Broadway, Suite B, Merrillville. In-person weight, hormone and hair-loss care.',
    h1: 'Weight loss and hormone care near Portage, 17 miles by I-65.',
    intro: 'The address is 8550 Broadway, Suite B, southwest of Portage, and most of the drive is interstate. Online booking is open.',
    heroImage: 'behindWindow',
    route: { eyebrow: 'The interstate route', heading: 'Longer on the map, steadier on the clock.', body: 'From the center of Portage, the usual route reaches I-65 and follows it south to Merrillville, finishing on Broadway: about 17 miles. For a weekday at noon, Google Maps shows a typical drive of 20 to 30 minutes. A shorter route of about 15 miles starts on Central Avenue before joining I-65, and its typical range is wider, 22 to 40 minutes. There is a free parking lot on site.' },
    faq: [
      { question: 'How far is Apex from Portage?', answer: 'About 17 miles from the center of Portage by the usual interstate route. Google Maps shows a typical weekday midday drive of 20 to 30 minutes (checked December 2026). There is a free parking lot at the clinic.' }
    ]
  }),
  hammond: townPage({
    town: 'Hammond', slug: '/visit-from-hammond/', miles: 18.3,
    summary: 'About 18 miles. The Borman Expressway east and I-65 south.',
    title: 'Weight Loss & Hormone Care Near Hammond, IN | Apex Wellness',
    description: 'From Hammond, Apex Wellness is about 18 miles by the Borman Expressway and I-65, at 8550 Broadway, Suite B, Merrillville. In-person weight and hormone care.',
    h1: 'Weight loss and hormone care near Hammond, 18 miles by the Borman and I-65.',
    intro: 'The address is 8550 Broadway, Suite B, southeast of Hammond, and the drive is nearly all expressway. Online booking is open.',
    route: { eyebrow: 'The expressway route', heading: 'Borman east, I-65 south.', body: 'From downtown Hammond, Google Maps suggests the Borman Expressway (I-80/94) east and then I-65 south into Merrillville: about 18 miles. For a weekday at noon it shows a typical drive of 22 to 40 minutes, and Borman traffic is the main variable. The clinic is on Broadway, about half a mile south of US 30, with a free parking lot on site. Hammond is a big city, so start the map from your own address.' },
    faq: [
      { question: 'How far is Apex from Hammond?', answer: 'About 18 miles from downtown Hammond. Google Maps shows a typical weekday midday drive of 22 to 40 minutes, depending on Borman Expressway traffic (checked December 2026). There is a free parking lot at the clinic.' }
    ]
  })
});

// Every town page, nearest first, as link cards for the Merrillville location page.
export const nearbyTownCards = Object.freeze(
  Object.values(nearbyVisitPages)
    .slice()
    .sort((a, b) => a.miles - b.miles)
    .map((page) => ({ title: `From ${page.town}`, body: page.summary, href: page.slug, label: `Plan from ${page.town}` }))
);
