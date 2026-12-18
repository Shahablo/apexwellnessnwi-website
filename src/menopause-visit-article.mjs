// Shahab approved auto-published articles on December 6, 2026 (docs/editorial-publishing.md, "Current direction").
// Menopause series, part 6 (final). Published by the scheduled content run without a per-article owner or clinician read.
// No named reviewer was supplied, so no "medically reviewed by" credit is published.
// Visit facts (length, what to bring, in person, cash-pay, the $49 offer) come from src/clinic-facts.mjs,
// src/opening-week-article.mjs and src/womens-hrt-page.mjs.
import { clinicPhone } from './clinic-facts.mjs';

export const menopauseVisitArticle = Object.freeze({
  slug: '/blog/menopause-visit-merrillville-what-to-expect/',
  status: 'published',
  editorialType: 'clinical-owner-standing-approval',
  title: 'What a Menopause Visit Looks Like in Merrillville | Apex',
  description: 'What happens at a menopause visit at Apex Wellness in Merrillville: who you meet, what to bring, when labs help, and the $49 first visit with labs.',
  eyebrow: 'Women’s hormone care',
  readTime: '5 minute read',
  h1: 'What a menopause visit at Apex looks like',
  intro: 'What actually happens at a menopause visit? At Apex Wellness in Merrillville it is mostly a conversation. You sit down in person with our nurse practitioner for about 45 minutes, go through what has changed, and leave knowing your options and your next step. The first visit with labs is $49.\n\nThis is the last part of our six-part menopause series. The earlier parts covered symptoms, perimenopause, hormone therapy and the changes that come later. This one covers the appointment itself, so nothing about it is a surprise.',
  excerpt: 'A menopause visit at Apex is a conversation first. Who you meet, what to bring, when labs help and what the $49 first visit covers.',
  published: '2026-12-18',
  modified: '2026-12-18',
  richText: true,
  category: 'Women’s Midlife Care',
  author: 'Apex Wellness Editorial Team',
  heroImage: 'women',
  relatedService: { label: 'Explore women’s hormone replacement therapy', href: '/womens-hormone-replacement-therapy/' },
  sections: [
    {
      heading: 'Before you come',
      paragraphs: [
        'A little homework makes the visit far more useful. The Menopause Society suggests writing down your symptoms, how often they happen and what time of day they show up, along with the questions you do not want to forget.',
        'A week or two of notes on your phone is plenty. If you are not sure what counts as a symptom, [part one of this series](/blog/menopause-symptoms-more-than-hot-flashes/) has the longer list. Then bring:'
      ],
      bullets: [
        'A photo ID.',
        'A list of your medications and supplements, including herbal products. The FDA specifically says to tell your clinician about any herbs or supplements you take.',
        'Lab results from the past year, if you have them. If you do not, come anyway.',
        'The date of your last period, or your best guess, and anything that has changed about your cycle.'
      ]
    },
    {
      heading: 'Who you will meet',
      paragraphs: [
        'Visits are in person at 8550 Broadway, Suite B. You will meet Alex Auriemma, our medical assistant, and your visit is with Shanon Mekola, our family nurse practitioner. Shanon started her nursing career in 1999 and has practiced as a family nurse practitioner since 2018.',
        'There is no telehealth option, so plan on coming in.'
      ]
    },
    {
      heading: 'What the conversation covers',
      paragraphs: [
        'Shanon will ask about your symptoms, your periods, your medications, your health history and what you most want to be different. Sleep, mood, weight and energy are part of it too, because they overlap with menopause and with each other.',
        'Say the uncomfortable things out loud. The Menopause Society points out that bladder leaks and changes in sex belong in a menopause visit, and that women often write symptoms off as normal aging when there are real treatments. We covered those quieter symptoms in [part five](/blog/menopause-vaginal-bladder-changes-bone-loss/).',
        'Mention any bleeding after menopause, even light spotting. The federal Office on Women’s Health says bleeding after menopause is not normal and should be checked right away.'
      ]
    },
    {
      heading: 'Do you need hormone tests?',
      paragraphs: [
        'Often, no. This surprises people. The Office on Women’s Health says a clinician can usually tell whether you are in perimenopause from your age, your symptoms and the changes in your periods, and that blood hormone tests are usually not needed.',
        'Labs still have a place. They can help look for other causes of symptoms like fatigue or weight change, and they can guide care when the picture is not clear. At Apex, labs are drawn when they are clinically appropriate for you, and Shanon will explain what is being checked and why.'
      ]
    },
    {
      heading: 'Talking through your options',
      paragraphs: [
        'Nobody is signed up for hormones on the way in. The Office on Women’s Health describes menopause treatment as a shared decision: you and your clinician look at your symptoms, your health history and the benefits and risks for you, then decide together.',
        'For some women that leads to [hormone replacement therapy](/womens-hormone-replacement-therapy/). For others it is a non-hormonal prescription, a vaginal treatment, changes to sleep and activity, or a referral to gynecology. If you have had breast cancer, your cancer care team needs to be part of the decision.',
        'If you want to read ahead, [hormone therapy basics](/blog/hormone-therapy-basics-types-forms-timing/) explains the types and forms, and [part four](/blog/hormone-therapy-myths-whi-fda-label-change/) covers the risks people worry about most. Shanon will tell you plainly what Apex can offer and when another clinician is the better next stop.'
      ]
    },
    {
      heading: 'What it costs',
      paragraphs: [
        'Apex is cash-pay and does not bill insurance. Under our grand-opening offer, your first visit with labs is $49. Any further testing or treatment is separate, and you will hear the cost before you agree to it.',
        `For anything beyond the first visit, call ${clinicPhone.display} for pricing.`
      ]
    },
    {
      heading: 'After the visit',
      paragraphs: [
        'You leave knowing the next step. If treatment starts, follow-up is where you report back: what improved, what did not, and any side effects. Plans get adjusted from there.',
        'If you think of more questions on the drive home, that is normal. The Menopause Society’s advice is to schedule a follow-up visit when one appointment does not cover everything, and we agree.'
      ]
    },
    {
      heading: 'Booking a visit in Northwest Indiana',
      paragraphs: [
        `We are open Wednesday, Thursday and Friday from 11 a.m. to 5 p.m. and Saturday from 9 a.m. to 1 p.m. You can [book online](/founding-patients/) in about a minute or call ${clinicPhone.display}.`,
        'We are a short drive from Crown Point, Schererville, Hobart and Munster. Wherever you are coming from, bring your notes and your questions. That is enough to start.'
      ]
    }
  ],
  sources: [
    { label: 'The Menopause Society: Are You Asking the Right Questions to Make the Most of Your Menopause Healthcare Visit? (2024)', href: 'https://menopause.org/wp-content/uploads/press-release/preparing-for-menopause-visit.pdf' },
    { label: 'Office on Women’s Health (U.S. Department of Health and Human Services): Menopause basics', href: 'https://www.womenshealth.gov/article/menopause-basics' },
    { label: 'Office on Women’s Health: Menopause treatment', href: 'https://womenshealth.gov/menopause/menopause-treatment' },
    { label: 'U.S. Food and Drug Administration: Menopause', href: 'https://www.fda.gov/consumers/womens-health-topics/menopause' },
    { label: 'Apex Wellness: Women’s Hormone Replacement Therapy', href: 'https://apexwellnessnwi.com/womens-hormone-replacement-therapy/' },
    { label: 'Apex Wellness: Location and hours', href: 'https://apexwellnessnwi.com/merrillville/' }
  ],
  disclaimerHeading: 'About this article',
  disclaimer: 'This article provides general educational information and is not medical advice, diagnosis, or treatment. Individual risks and treatment decisions require evaluation by a qualified healthcare professional. Apex Wellness does not provide urgent or emergency care. Call 911 or go to the nearest emergency department for a medical emergency.',
  editorialNote: 'Prepared by the Apex Wellness Editorial Team as part six of our menopause series. Facts are attributed to the linked sources and to the clinic’s confirmed visit details. No individual clinician review is claimed.',
  ctaBody: 'Read about women’s hormone replacement therapy at Apex.'
});
