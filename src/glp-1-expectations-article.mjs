// Shahab approved auto-published articles on December 6, 2026 (docs/editorial-publishing.md, "Current direction").
// GLP-1 expectations and side effects. This replaces the September 14, 2026 draft that sat in src/blog-posts.mjs as a
// scheduling hold. Every fact and source was rechecked on January 1, 2027 against the current labels and rewritten to the
// current content rules, so the September hash approval no longer describes this text; it is released under the
// December 6 standing approval by the scheduled content run, without a per-article owner or clinician read.
// No named reviewer was supplied, so no "medically reviewed by" credit is published.
// No dose, dosing schedule, brand name, weight-loss figure or pharmacy sourcing claim is given (medication claim guard,
// December 24, 2026). Clinic facts (the $49 offer, booking) come from src/content.mjs and src/clinic-facts.mjs.
import { clinicPhone } from './clinic-facts.mjs';

export const glp1ExpectationsArticle = Object.freeze({
  slug: '/blog/glp-1-weight-loss-expectations-side-effects/',
  status: 'published',
  editorialType: 'clinical-owner-standing-approval',
  title: 'GLP-1 Weight Loss: What to Expect | Northwest Indiana | Apex',
  description: 'Thinking about a GLP-1 for weight loss? What the first months are like, common side effects, warning signs and what happens if you stop. For adults in NWI.',
  eyebrow: 'Weight and metabolic care',
  readTime: '6 minute read',
  h1: 'Starting a GLP-1 for weight loss: what to expect and which side effects to watch',
  intro: 'GLP-1 medicines lower appetite and slow digestion, and for many adults with obesity they lead to weight loss over months, not weeks. The most common side effects are stomach and bowel symptoms such as nausea, diarrhea, constipation and vomiting. They tend to show up when the dose goes up and ease with time.\n\nThat is the short answer. The rest of this guide covers what the first months are like, which symptoms need a call, who should not take these medicines and what happens if you stop.',
  excerpt: 'What the first months on a GLP-1 are like, the side effects most people ask about, the warning signs that need a call, and what happens if you stop.',
  published: '2027-01-01',
  modified: '2027-01-01',
  richText: true,
  category: 'Weight & Metabolic Care',
  author: 'Apex Wellness Editorial Team',
  heroImage: null,
  relatedService: { label: 'Explore weight and metabolic care', href: '/weight-management/' },
  sections: [
    {
      heading: 'What “GLP-1” means',
      paragraphs: [
        'GLP-1 is a hormone your gut releases after a meal. It tells the brain you are full, prompts the pancreas to release insulin and slows how fast the stomach empties. GLP-1 medicines copy that signal, so people feel less hungry and get full sooner.',
        'Semaglutide is one example. Tirzepatide acts on two receptors, GIP and GLP-1, and usually gets grouped in when people say “GLP-1s.” The National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK) says weight management medicines are meant for adults with a BMI of 30 or more, or 27 or more with a weight-related health problem such as high blood pressure or type 2 diabetes. It also says they work best alongside changes in eating and activity, not in place of them.'
      ]
    },
    {
      heading: 'The first months are a ramp',
      paragraphs: [
        'These medicines start at a low dose and step up gradually. That is on purpose. It gives your stomach time to adjust, and the labels allow a prescriber to hold a step longer if you are not tolerating it. Moving up faster does not mean better results. It mostly means more nausea.',
        'Many people notice less hunger and fewer cravings before the scale moves much. Weight then changes over months, and it does not fall in a straight line. Water, constipation, a salty dinner at a Region fish fry or a menstrual cycle can hide the trend for a week or two. No study average can tell you what your own result will be.'
      ]
    },
    {
      heading: 'Side effects most people ask about',
      paragraphs: ['The FDA labels for the weekly weight management injections list these among the most common reactions:'],
      bullets: [
        'Nausea',
        'Diarrhea',
        'Vomiting',
        'Constipation',
        'Stomach pain',
        'Indigestion, burping or reflux',
        'Fatigue',
        'Hair shedding'
      ],
      paragraphsAfterBullets: [
        'MedlinePlus, the National Library of Medicine’s patient site, notes that most side effects come with higher doses and get better with time.'
      ]
    },
    {
      heading: 'Habits that help',
      paragraphs: [
        'A 2025 advisory from four nutrition and obesity medicine societies gives practical advice for the early weeks. Eat small meals and stop when you are comfortably full. Go easy on large or fatty meals, which are the ones most likely to bring on nausea or vomiting. Keep fluids up, add fiber gradually if constipation sets in, and keep alcohol low because it can make nausea and reflux worse.',
        'The same advisory points out that part of the weight people lose is lean tissue, including muscle. Its answer is protein-rich food eaten first at each meal, plus strength training at least three times a week along with regular aerobic activity. A winter walk counts toward the second part, and we listed [places to walk in Lake County this winter](/blog/where-to-walk-lake-county-indiana-winter/).',
        'Ask your prescriber before adding an anti-nausea medicine, a laxative or a supplement. If symptoms do not settle, say so. Staying at a lower dose, slowing down or stopping are all reasonable outcomes of that conversation.',
        'One thing habits will not fix is hair shedding. The labels tie it to the weight loss itself, and [our guide to hair loss causes](/blog/hair-loss-men-women-causes-when-to-get-checked/) explains why a fast change in weight can do that.'
      ]
    },
    {
      heading: 'Symptoms that need a call',
      paragraphs: ['The labels carry warnings about rarer but serious problems, including pancreatitis, gallbladder disease, kidney injury from dehydration and severe stomach reactions. Contact your prescriber promptly for:'],
      bullets: [
        'Severe stomach pain that does not go away, especially if it spreads to your back',
        'Vomiting that keeps you from holding down fluids, or signs of dehydration such as dizziness and very little urine',
        'Pain in the upper right belly with fever or yellowing of the skin or eyes',
        'Any change in vision',
        'Shakiness, sweating or confusion from low blood sugar, mainly if you also take insulin or a sulfonylurea'
      ],
      paragraphsAfterBullets: [
        'Call 911 for trouble breathing or swallowing, or swelling of the face, lips, tongue or throat. Those can be signs of a serious allergic reaction.'
      ]
    },
    {
      heading: 'Who should not take one, and what to mention first',
      paragraphs: [
        'Semaglutide and tirzepatide carry a boxed warning because they caused thyroid C-cell tumors in rodents. Whether that happens in people is not known. Anyone with a personal or family history of medullary thyroid cancer, or of Multiple Endocrine Neoplasia syndrome type 2, should not take them.',
        'Pregnancy matters too. The labels say to stop when a pregnancy is recognized, and the semaglutide label advises stopping at least two months before a planned one. The tirzepatide label says birth control pills may not work as well for four weeks after starting and after each dose increase, so it advises switching to a non-oral method or adding a barrier method during those windows.',
        'Tell your clinician about diabetes medicines, past pancreatitis or gallbladder trouble, kidney problems and diabetic eye disease. If you have surgery or a procedure with sedation coming up, tell that team you take a GLP-1. The labels ask for this because of rare reports of stomach contents entering the lungs during anesthesia.'
      ]
    },
    {
      heading: 'What happens if you stop',
      paragraphs: [
        'NIDDK puts it plainly: you will probably regain some weight after stopping. In a follow-up to one large semaglutide trial, people regained about two thirds of the weight they had lost within a year of coming off it. In a tirzepatide trial, people switched to a placebo after 36 weeks regained weight, while those who stayed on it kept losing.',
        'That is not a character flaw. It is a big part of why obesity is treated as a long-term condition. It is also why cost and a plan for the long run belong in the first conversation, not the last. The nutrition advisory notes that in everyday practice, half or more of patients stop within a year.'
      ]
    },
    {
      heading: 'A word on where the medicine comes from',
      paragraphs: [
        'The FDA has warned about GLP-1 products sold online, including products labeled “for research purposes.” It also reminds patients that compounded drugs are not FDA-approved, which means the agency does not review them for safety, effectiveness or quality, and it has received reports of dosing errors that put people in the hospital. Its advice is simple: get a prescription from your own licensed clinician and fill it at a state-licensed pharmacy.'
      ]
    },
    {
      heading: 'Weight care at Apex Wellness in Merrillville',
      paragraphs: [
        'At Apex, [weight and metabolic care](/weight-management/) starts with an in-person visit with Shanon Mekola, our family nurse practitioner. She goes over your history, your goals and what you have already tried, and labs are drawn in the office. Medication is one possible tool. A plan can also be built around nutrition and strength work, and booking a visit does not mean a prescription.',
        `Apex is cash-pay, and a first visit with labs is $49. For anything beyond that, call ${clinicPhone.display} for pricing. You can also [book online](/founding-patients/).`
      ]
    }
  ],
  sources: [
    { label: 'DailyMed: FDA prescribing information for semaglutide for chronic weight management (injection and tablets)', href: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b' },
    { label: 'DailyMed: FDA prescribing information for tirzepatide for chronic weight management (revised December 2026)', href: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b' },
    { label: 'NIDDK: Prescription Medications to Treat Overweight & Obesity', href: 'https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity' },
    { label: 'MedlinePlus Medical Encyclopedia: GLP-1 agonists', href: 'https://medlineplus.gov/ency/article/007853.htm' },
    { label: 'FDA: Concerns with Unapproved GLP-1 Drugs Used for Weight Loss (content current as of December 18, 2026)', href: 'https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss' },
    { label: 'Mozaffarian and colleagues, Obesity 2025: Nutritional priorities to support GLP-1 therapy for obesity, a joint advisory', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12304835/' },
    { label: 'Wilding and colleagues, Diabetes, Obesity and Metabolism 2022: Weight regain after withdrawal of semaglutide, the STEP 1 trial extension', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9542252/' },
    { label: 'American College of Cardiology: SURMOUNT-4 trial summary (Aronne and colleagues, JAMA 2023)', href: 'https://www.acc.org/Latest-in-Cardiology/Clinical-Trials/2023/12/31/01/48/surmount-4' },
    { label: 'Apex Wellness: Weight and Metabolic Care', href: 'https://apexwellnessnwi.com/weight-management/' }
  ],
  disclaimerHeading: 'About this article',
  disclaimer: 'This article provides general educational information and is not medical advice, diagnosis, or treatment. Do not start, stop, combine or change a prescription medicine without instructions from a qualified healthcare professional who knows your circumstances. Apex Wellness does not provide urgent or emergency care. Call 911 or go to the nearest emergency department for a medical emergency.',
  editorialNote: 'Prepared by the Apex Wellness Editorial Team. Facts are attributed to the linked sources and were checked on January 1, 2027. No individual clinician review is claimed.',
  ctaBody: 'Read about weight and metabolic care at Apex.'
});
