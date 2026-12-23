// Shahab approved auto-published articles on December 6, 2026 (docs/editorial-publishing.md, "Current direction").
// Hair-loss overview article. Published by the scheduled content run without a per-article owner or clinician read.
// No named reviewer was supplied, so no "medically reviewed by" credit is published.
// No treatment or medication is named: the hair-loss service page says specific options are still being finalized.
// Clinic facts (the $49 offer, booking) come from src/content.mjs and src/clinic-facts.mjs.
import { clinicPhone } from './clinic-facts.mjs';

export const hairLossCausesArticle = Object.freeze({
  slug: '/blog/hair-loss-men-women-causes-when-to-get-checked/',
  status: 'published',
  editorialType: 'clinical-owner-standing-approval',
  title: 'Hair Loss in Men and Women: Causes | Merrillville | Apex',
  description: 'Why hair thins or sheds in men and women, which causes grow back on their own, and the signs that mean it is time to get checked in Northwest Indiana.',
  eyebrow: 'Hair-loss care',
  readTime: '5 minute read',
  h1: 'Hair loss in men and women: common causes and when to get it checked',
  intro: 'Most hair loss in adults comes down to a short list of causes: inherited pattern thinning, a temporary shed after stress, illness or childbirth, or a medical issue such as thyroid disease or low iron. Which one you have matters. Some grow back on their own, and some do best when they are caught early.\n\nThis guide covers the common causes in men and women, the signs that should prompt a visit, and what an evaluation usually involves.',
  excerpt: 'Thinning, shedding or a bald patch can have very different causes. Here is how to tell them apart and when it is worth getting checked.',
  published: '2026-12-23',
  modified: '2026-12-23',
  richText: true,
  category: 'Hair-Loss Care',
  author: 'Apex Wellness Editorial Team',
  heroImage: null,
  relatedService: { label: 'Explore hair-loss care', href: '/hair-loss-care/' },
  sections: [
    {
      heading: 'Is it shedding or hair loss?',
      paragraphs: [
        'Finding hair in the shower drain is normal. The American Academy of Dermatology says most people shed about 50 to 100 hairs a day.',
        'Dermatologists separate two things. Excessive shedding means more hair than usual is falling out, often after a shock to the body, and it usually settles down. Hair loss means something is stopping hair from growing, and it tends to continue until the cause is dealt with. You can have both at once, which is one reason a proper look helps.'
      ]
    },
    {
      heading: 'The most common cause runs in families',
      paragraphs: [
        'Hereditary hair loss, also called male or female pattern hair loss, is the most common cause worldwide. The National Library of Medicine estimates it affects about 50 million men and 30 million women in the United States.',
        'It looks different in men and women:'
      ],
      bullets: [
        'In men, it usually starts above the temples. The hairline pulls back into an M shape and the crown thins.',
        'In women, hair thins across the top of the head and the part gets wider. The hairline usually stays put, and total baldness is rare.'
      ],
      paragraphsAfterBullets: [
        'Pattern hair loss tends to progress slowly. The Academy notes that treatment can help stop or slow it, and that starting earlier works better than waiting.'
      ]
    },
    {
      heading: 'When pattern hair loss tends to show up',
      paragraphs: [
        'It can start as early as the teens, and the odds go up with age. More than half of men over 50 have some degree of it.',
        'In women it is most likely after menopause. If your part started widening around the same time as other midlife changes, our guide to [menopause symptoms beyond hot flashes](/blog/menopause-symptoms-more-than-hot-flashes/) may be useful too.'
      ]
    },
    {
      heading: 'Shedding that shows up months after a stressor',
      paragraphs: [
        'A sudden increase in shedding often traces back to something that happened a few months earlier. That delay is why people rarely connect the two. The Academy lists these common triggers:'
      ],
      bullets: [
        'Losing 20 pounds or more',
        'Giving birth',
        'A high fever, surgery or recovering from an illness',
        'Heavy stress, such as a divorce, a job loss or caring for a sick family member',
        'Stopping birth control pills'
      ],
      paragraphsAfterBullets: [
        'The good news is that this kind of shedding is usually temporary. Once the stressor is behind you, hair typically returns to its usual fullness within six to nine months.'
      ]
    },
    {
      heading: 'If you are losing weight on purpose',
      paragraphs: [
        'It helps to know about that delay ahead of time. MedlinePlus notes that crash diets, especially ones low in protein, can set off shedding. Our article on [what medical weight management means](/blog/medical-weight-management-what-it-means/) explains why a supervised plan looks at nutrition and not only the scale.'
      ]
    },
    {
      heading: 'Medical causes worth ruling out',
      paragraphs: ['Sometimes hair is the first place another problem shows up. Causes a clinician will want to consider include:'],
      bullets: [
        'Thyroid disease, which can thin hair and is treatable',
        'Too little iron, protein, zinc or biotin',
        'Hormone conditions in women such as polycystic ovary syndrome (PCOS), often with irregular periods, acne or new facial hair',
        'Alopecia areata, where the immune system attacks hair follicles and hair falls out in round patches about the size of a quarter',
        'Scalp conditions such as a fungal infection or psoriasis',
        'A medication side effect'
      ],
      paragraphsAfterBullets: [
        'If you suspect a medication, talk with the person who prescribed it before you stop taking it.',
        'Hair habits count too. Tight ponytails, braids and extensions that pull constantly can cause loss that becomes permanent, and so can repeated damage from harsh chemical treatments. Easing up early is the best protection.'
      ]
    },
    {
      heading: 'When to get it checked',
      paragraphs: ['Gradual thinning that matches your family history is not an emergency, though it is still fair to ask about. MedlinePlus recommends seeing a medical professional when you notice:'],
      bullets: [
        'Hair coming out fast, or in an unusual pattern',
        'Hair loss in your teens or twenties',
        'Pain or itching along with the hair loss',
        'A scalp that looks red, scaly or infected',
        'Bald spots in your beard or eyebrows',
        'In women, a male pattern of balding, or hair loss with acne, facial hair or irregular periods',
        'Weight gain, fatigue, muscle weakness or always feeling cold along with the hair changes'
      ],
      paragraphsAfterBullets: [
        'Some types of hair loss scar the follicle, and a scarred follicle cannot regrow hair. That is the main reason not to wait a year to see if things improve.'
      ]
    },
    {
      heading: 'What an evaluation looks like',
      paragraphs: [
        'It is mostly questions and a close look. According to MedlinePlus, a medical history and an exam of your hair and scalp are usually enough to find the cause. Expect to be asked when it started, where you are losing hair, whether it runs in your family, how you care for your hair, and whether you have been sick, stressed or dieting lately.',
        'Blood tests can check for causes such as thyroid disease or low iron when your history points that way. Less often, a hair is examined under a microscope or a small sample of scalp skin is taken, which is usually done by a dermatologist.',
        'At Apex Wellness in Merrillville, [hair-loss care](/hair-loss-care/) starts with that kind of evaluation, in person with Shanon Mekola, our family nurse practitioner. Whether treatment makes sense, and which kind, depends on what the evaluation finds.',
        `Apex is cash-pay, and a first visit with labs is $49. For anything beyond that, call ${clinicPhone.display} for pricing. You can also [book online](/founding-patients/).`
      ]
    }
  ],
  sources: [
    { label: 'American Academy of Dermatology: Hair loss, who gets and causes', href: 'https://www.aad.org/public/diseases/hair-loss/causes/18-causes' },
    { label: 'American Academy of Dermatology: Do you have hair loss or hair shedding?', href: 'https://www.aad.org/public/diseases/hair-loss/insider/shedding' },
    { label: 'MedlinePlus Medical Encyclopedia: Hair loss', href: 'https://medlineplus.gov/ency/article/003246.htm' },
    { label: 'MedlinePlus Genetics: Androgenetic alopecia', href: 'https://medlineplus.gov/genetics/condition/androgenetic-alopecia' },
    { label: 'National Institute of Arthritis and Musculoskeletal and Skin Diseases: Alopecia areata', href: 'https://www.niams.nih.gov/health-topics/alopecia-areata' },
    { label: 'Apex Wellness: Hair-Loss Care', href: 'https://apexwellnessnwi.com/hair-loss-care/' }
  ],
  disclaimerHeading: 'About this article',
  disclaimer: 'This article provides general educational information and is not medical advice, diagnosis, or treatment. Individual risks and treatment decisions require evaluation by a qualified healthcare professional. Apex Wellness does not provide urgent or emergency care. Call 911 or go to the nearest emergency department for a medical emergency.',
  editorialNote: 'Prepared by the Apex Wellness Editorial Team. Facts are attributed to the linked sources and were checked on December 23, 2026. No individual clinician review is claimed.',
  ctaBody: 'Read about hair-loss care at Apex.'
});
