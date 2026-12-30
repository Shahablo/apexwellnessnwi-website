// Shahab approved auto-published articles on December 6, 2026 (docs/editorial-publishing.md, "Current direction").
// Local, seasonal, nonmedical article on winter places to walk in Lake County. Published by the scheduled content run without a per-article owner read.
// No dose, drug name, outcome promise or named reviewer. Trail and park facts are attributed to the linked sources.
// Clinic facts (the $49 offer, booking) come from src/content.mjs and src/clinic-facts.mjs.
import { clinicPhone } from './clinic-facts.mjs';

export const winterWalkingLakeCountyArticle = Object.freeze({
  slug: '/blog/where-to-walk-lake-county-indiana-winter/',
  status: 'published',
  editorialType: 'nonmedical',
  title: 'Where to Walk in Lake County This Winter | Northwest Indiana',
  description: 'Paved trails, county parks and indoor options for winter walking around Lake County, Indiana, plus how to dress for it and what to ask a gym.',
  eyebrow: 'Northwest Indiana life',
  readTime: '5 minute read',
  h1: 'Where to walk in Lake County this winter: trails, parks and indoor options',
  intro: 'If you want somewhere to walk in Lake County between now and March, you have more choices than the treadmill. The Oak Savannah Trail is flat and paved from Griffith to Hobart, Lemon Lake has a one-mile paved loop, the county parks stay open all year, and on the days the wind wins there are indoor options that cost little or nothing.\n\nHere is a short list of places, what to know before you go, and a few questions to ask if you would rather join a gym.',
  excerpt: 'Paved trails, county parks and indoor backups for winter walking around Lake County, with what to wear and what to ask a gym before you join.',
  published: '2026-12-30',
  modified: '2026-12-30',
  richText: true,
  category: 'Northwest Indiana Life',
  author: 'Apex Wellness Editorial Team',
  heroImage: null,
  relatedService: { label: 'Explore weight and metabolic care', href: '/weight-management/' },
  sections: [
    {
      heading: 'Paved and flat: the easiest winter miles',
      paragraphs: [
        'Pavement matters more in January than in June. It drains, it gets packed down by other walkers, and you can see what you are stepping on.',
        'The **Oak Savannah Trail** is the long one. The National Park Service lists it at about 12 miles of asphalt, eight feet wide and nearly level, running from Griffith to Hobart and crossing Lake George on the way into town. It is free, open daily from 6 a.m. to 11 p.m., and leashed dogs are welcome. One thing to plan for: there are no restrooms or drinking water at either trailhead.',
        'At its Griffith end the trail meets the Erie Lackawanna Trail, which we covered in our piece on [New Year’s resolutions that last](/blog/new-year-resolutions-that-last-northwest-indiana/). You do not need to do the whole thing. Park, walk 15 minutes out, turn around.',
        'For something shorter, **Lemon Lake County Park** has a one-mile paved trail around the lake. Lake County Parks also lists more than five miles of hillier dirt trails there for days when the ground is firm.'
      ]
    },
    {
      heading: 'County parks that stay open all winter',
      paragraphs: ['Lake County Parks keeps its parks open year round. Two that are close to Merrillville:'],
      bullets: [
        'Oak Ridge Prairie in Griffith is open from 7 a.m. to sunset. It has five miles of trails through woods, marsh and prairie, a sledding hill, and it is the trailhead for the Oak Savannah Trail. There can be a parking fee when a gatekeeper is on duty.',
        'Deep River County Park in Hobart is open from 7 a.m. to dusk. The county lists more than five miles of trails, with the easier walking around Wood’s Historic Grist Mill and the lake. The wooded river trails can be wet when the water is high.'
      ],
      paragraphsAfterBullets: [
        'When there is enough snow, the county lists cross-country ski trails at Lemon Lake, Stoney Run, Oak Ridge Prairie and Deep River, with ski rentals at Oak Ridge Prairie and Stoney Run when conditions are good. Check the park’s Facebook page or call before you load the car.'
      ]
    },
    {
      heading: 'When it is too cold or too icy',
      paragraphs: [
        'Have an indoor backup picked out before you need it. The CDC points to shopping malls for a reason: they are out of the weather, well lit, flat and wide, and they have restrooms and benches. That works for walkers, wheelchair users and anyone pushing a stroller. The CDC suggests asking whether your local mall has a walking program, and you can also just show up with a friend.',
        'In Merrillville, the Dean and Barbara White Community Center at 6600 Broadway opened in 2021 with a padded indoor track above the gym and a fitness center. Hours and membership details change, so check with Merrillville Parks and Recreation for the current ones.',
        'And home counts. The CDC’s winter list includes exercise videos, stairs, and chores like vacuuming and shoveling.'
      ]
    },
    {
      heading: 'Dress for the first ten minutes',
      paragraphs: ['The American Heart Association’s cold-weather advice is practical:'],
      bullets: [
        'Wear layers you can take off. Start with a base layer that pulls sweat away from your skin, not cotton, because wet cotton makes you colder. Add fleece, then a thin waterproof shell.',
        'Drink water even if you do not feel thirsty. Thirst is not a reliable signal in the cold.',
        'Know the signs of hypothermia: shivering, clumsiness, confusion, slurred speech, sleepiness. Children and older adults are at higher risk.',
        'If you are recovering from a heart attack or stroke, talk with a health care professional before you start.'
      ],
      paragraphsAfterBullets: ['Wind off the lake changes the math quickly. Check the forecast, and on icy days take the indoor option without guilt.']
    },
    {
      heading: 'How much walking is enough?',
      paragraphs: [
        'The CDC says adults should get at least 150 minutes of moderate activity a week. Walking counts, and so does rolling a wheelchair. You can split it up however your week allows: about 22 minutes a day, or 30 minutes on five days.',
        'If you are starting from zero, start smaller than that. Our worksheet on [what staying active means to you](/blog/staying-active-as-you-age-personal-goals/) can help you pick a goal that fits your actual week.'
      ]
    },
    {
      heading: 'If you would rather join a gym',
      paragraphs: ['Plenty of people do better with a roof, a schedule and other humans around. Before you sign anything, ask:'],
      bullets: [
        'Can I try a class or a week before I commit?',
        'What does the contract say about canceling or pausing?',
        'How busy is it at the time I would actually come?',
        'Will someone show me how to use the equipment or scale a workout for a beginner?',
        'Is there somewhere to walk indoors, like a track or treadmills that are usually open?'
      ],
      paragraphsAfterBullets: ['A gym ten minutes from home that you visit twice a week beats a nicer one across the county that you visit twice a year.']
    },
    {
      heading: 'Where Apex fits',
      paragraphs: [
        'We are a clinic, not a gym, and we like working with the gyms and studios around us. You can see who we have teamed up with on our [community partners](/community-partners/) page.',
        'If part of your winter plan is a weight or energy goal you would like to talk through with a clinician, [weight and metabolic care](/weight-management/) visits at Apex Wellness in Merrillville are in person with Shanon Mekola, our family nurse practitioner.',
        `Apex is cash-pay, and a first visit with labs is $49. For anything beyond that, call ${clinicPhone.display} for pricing. You can also [book online](/founding-patients/).`
      ]
    }
  ],
  sources: [
    { label: 'National Park Service: Oak Savannah Trail', href: 'https://www.nps.gov/indu/planyourvisit/oak-savannah.htm' },
    { label: 'Lake County Parks: Hiking', href: 'https://www.lakecountyparks.com/362/Hiking' },
    { label: 'Lake County Parks: Oak Ridge Prairie', href: 'https://www.lakecountyparks.com/245/Oak-Ridge-Prairie' },
    { label: 'Lake County Parks: Deep River County Park', href: 'https://lakecountyparks.com/151/Deep-River-County-Park' },
    { label: 'Lake County Parks: Cross Country Skiing', href: 'https://lakecountyparks.com/188/Cross-Country-Skiing' },
    { label: 'CDC: Walk in the mall', href: 'https://www.cdc.gov/physical-activity/features/walk-in-mall.html' },
    { label: 'CDC: Stay active this winter', href: 'https://www.cdc.gov/physical-activity/features/stay-active-this-winter.html' },
    { label: 'American Heart Association: How to Stay Active in Cold Weather', href: 'https://www.heart.org/healthy-living/fitness/getting-active/how-to-stay-active-in-cold-weather' },
    { label: 'Methodist Hospitals: Merrillville’s new community center on opening day', href: 'https://methodisthospitals.org/from-rock-wall-to-pickleball-merrillvilles-new-community-center-gets-rave-reviews-on-opening-day/' },
    { label: 'Town of Merrillville: Parks, Recreation and Culture', href: 'https://www.merrillville.in.gov/parks' }
  ],
  disclaimerHeading: 'About this article',
  disclaimer: 'This article provides general educational information and is not medical advice, diagnosis, or treatment. Individual risks and treatment decisions require evaluation by a qualified healthcare professional. Apex Wellness does not provide urgent or emergency care. Call 911 or go to the nearest emergency department for a medical emergency.',
  editorialNote: 'Prepared by the Apex Wellness Editorial Team. Facts are attributed to the linked sources and were checked on December 30, 2026. Park hours, fees and trail conditions change, so confirm with the park before you go. No individual clinician review is claimed.',
  ctaBody: 'Read about weight and metabolic care at Apex.'
});
