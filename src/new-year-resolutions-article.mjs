// Shahab approved auto-published articles on December 6, 2026 (docs/editorial-publishing.md, "Current direction").
// Local, seasonal, nonmedical article on New Year resolutions. Published by the scheduled content run without a per-article owner read.
// No dose, drug name, outcome promise or named reviewer. Research figures are attributed to the linked sources.
// Clinic facts (the $49 offer, booking) come from src/content.mjs and src/clinic-facts.mjs.
import { clinicPhone } from './clinic-facts.mjs';

export const newYearResolutionsArticle = Object.freeze({
  slug: '/blog/new-year-resolutions-that-last-northwest-indiana/',
  status: 'published',
  editorialType: 'nonmedical',
  title: 'New Year’s Resolutions That Last | Northwest Indiana | Apex',
  description: 'Most resolutions fade by February. What research says helps one stick, plus winter places around Northwest Indiana to put yours to work.',
  eyebrow: 'Northwest Indiana life',
  readTime: '5 minute read',
  h1: 'New Year’s resolutions that last: what the research says, and where to practice in the Region',
  intro: 'Resolutions tend to last when they are small, specific and worded as something you will start doing, with a plan for the week when things go sideways. The big, vague ones built around quitting something are usually the ones that are gone by February.\n\nThat is roughly what the research shows. Here is how to set up a resolution for 2027 that is still around in March, and a few places in Northwest Indiana to work on it while it is cold.',
  excerpt: 'Small, specific and worded as something to start: what research says about resolutions that stick, with winter spots around the Region to use.',
  published: '2026-12-28',
  modified: '2026-12-28',
  richText: true,
  category: 'Northwest Indiana Life',
  author: 'Apex Wellness Editorial Team',
  heroImage: null,
  relatedService: { label: 'Explore weight and metabolic care', href: '/weight-management/' },
  sections: [
    {
      heading: 'What a year-long study found',
      paragraphs: [
        'Researchers in Sweden followed 1,066 people for a full year after they made New Year’s resolutions and published the results in the journal PLOS ONE. The most common resolutions will sound familiar: physical health for about a third of people, then weight loss, then eating habits.',
        'A year later, about 55 percent of the people who answered the final survey said they had kept their resolution going. That is a better number than most of us would guess.',
        'Two things separated the people who did well. Those who set a goal to start or add something did better than those who set a goal to stop or avoid something: about 59 percent called themselves successful, compared with 47 percent. And the group that got some support during the year reported more success than the group that got none.',
        'One caution: these were volunteers reporting on themselves, so treat the numbers as a direction, not a prediction.'
      ]
    },
    {
      heading: 'Turn “stop” into “start”',
      paragraphs: ['Most resolutions can be flipped. The behavior you want is often the same, but the second version tells you what to do on Tuesday.'],
      bullets: [
        '“Stop eating fast food at lunch” becomes “pack lunch on Monday, Wednesday and Friday.”',
        '“Quit sitting around after work” becomes “walk for 15 minutes after dinner.”',
        '“Stop staying up so late” becomes “phone on the charger in the kitchen by 10.”'
      ]
    },
    {
      heading: 'Make it small enough to do on a bad day',
      paragraphs: [
        'The National Institute of Diabetes and Digestive and Kidney Diseases, part of the NIH, suggests small, specific goals. Its example is walking for 10 minutes, three times a week. That sounds almost too easy, and that is the point. You can do it after a double shift or when the kids are sick.',
        'For a sense of where to build toward, the CDC says adults need 150 minutes of moderate activity a week, such as brisk walking, plus muscle-strengthening work on at least two days. That can be 30 minutes on five days, or shorter chunks spread through the day. The CDC also notes that any amount of activity brings some health benefit, so nobody has to start at 150.',
        'If “get in shape” feels too fuzzy to plan around, our worksheet on [what staying active means to you](/blog/staying-active-as-you-age-personal-goals/) can help you name what you are actually after.'
      ]
    },
    {
      heading: 'Give it more than three weeks',
      paragraphs: [
        'You may have heard a habit takes 21 days. In a University College London study published in the European Journal of Social Psychology, it took 66 days on average for a new daily behavior to feel automatic. Start on January 1 and that lands in the first week of March.',
        'The same study found that missing one chance to do the new behavior did not meaningfully set people back. People who were very inconsistent did not form the habit. So one skipped walk is nothing. A skipped week is the thing to watch for.'
      ]
    },
    {
      heading: 'Plan for the roadblocks you already know about',
      paragraphs: ['You can probably name what will get in the way before it happens. The NIDDK lists the usual ones and what helps:'],
      bullets: [
        'No time: fit activity into what you already do, like taking the stairs, and cook ahead for busy nights.',
        'Cost: walk at a park, a track or a mall. Frozen and canned produce count.',
        'Going it alone: ask a friend, relative or coworker to join you, or sign up for a class.',
        'Bad weather: have an indoor backup picked out before you need it.'
      ],
      paragraphsAfterBullets: [
        'It also helps to write down what you did and how you felt, even a few words on the calendar. And when you slip, the NIDDK’s advice is plain: a setback is not a failure. Remind yourself why you started and get back to it as soon as you can.'
      ]
    },
    {
      heading: 'Where to put it to work around the Region',
      paragraphs: ['A walking or outdoor resolution is easier to keep when you have somewhere to go. A few options close to home:'],
      bullets: [
        'The Erie Lackawanna Trail runs 17.6 paved miles between Crown Point and Hammond, passing through Griffith, Highland and Schererville. You only need the mile nearest your house.',
        'Indiana Dunes National Park stays open for hiking, snowshoeing and cross-country skiing. The park lends snowshoes for free at the Paul H. Douglas Center for use on its trail when the weather allows. Stay off the shelf ice along the lake. It looks solid and is not.',
        'Deep River Waterpark on U.S. 30 in Merrillville turns its plaza into an outdoor ice rink that opens the Friday after Thanksgiving, weather permitting. Check its website for current hours before you go.'
      ],
      paragraphsAfterBullets: ['Trails at the Dunes are not groomed, and conditions change quickly along the lake, so check before you drive up.']
    },
    {
      heading: 'When a check-in helps',
      paragraphs: [
        'Some resolutions are worth talking through with a clinician first. That includes starting to exercise after a long break when you have a health condition, or a weight goal you have tried for several times without it holding.',
        'At Apex Wellness in Merrillville, [weight and metabolic care](/weight-management/) visits are in person with Shanon Mekola, our family nurse practitioner. If you are not sure what that kind of visit covers, our article on [what medical weight management means](/blog/medical-weight-management-what-it-means/) explains it.',
        `Apex is cash-pay, and a first visit with labs is $49. For anything beyond that, call ${clinicPhone.display} for pricing. You can also [book online](/founding-patients/).`
      ]
    }
  ],
  sources: [
    { label: 'Oscarsson and colleagues, PLOS ONE 2020: A large-scale experiment on New Year’s resolutions', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7725288' },
    { label: 'University College London: How long does it take to form a habit?', href: 'https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit' },
    { label: 'NIDDK: Changing Your Habits for Better Health', href: 'https://www.niddk.nih.gov/health-information/diet-nutrition/changing-habits-better-health' },
    { label: 'CDC: Adult Activity, An Overview', href: 'https://www.cdc.gov/physical-activity-basics/guidelines/adults.html' },
    { label: 'National Park Service: Winter Activities at Indiana Dunes National Park', href: 'https://www.nps.gov/indu/planyourvisit/winteractivities.htm' },
    { label: 'Lake County Parks: Ice Skating', href: 'https://lakecountyparks.com/189/Ice-Skating' },
    { label: 'TrailLink: Erie Lackawanna Trail', href: 'https://www.traillink.com/trail/erie-lackawanna-trail' }
  ],
  disclaimerHeading: 'About this article',
  disclaimer: 'This article provides general educational information and is not medical advice, diagnosis, or treatment. Individual risks and treatment decisions require evaluation by a qualified healthcare professional. Apex Wellness does not provide urgent or emergency care. Call 911 or go to the nearest emergency department for a medical emergency.',
  editorialNote: 'Prepared by the Apex Wellness Editorial Team. Facts are attributed to the linked sources and were checked on December 28, 2026. No individual clinician review is claimed.',
  ctaBody: 'Read about weight and metabolic care at Apex.'
});
