// Shahab approved auto-published articles on December 6, 2026 (docs/editorial-publishing.md, "Current direction").
// Peptide overview article. Published by the scheduled content run without a per-article owner or clinician read.
// No named reviewer was supplied, so no "medically reviewed by" credit is published.
// Clinic facts (visit, pharmacy sourcing, who should not use peptides, the $49 offer, hours) come from
// src/peptide-pages.mjs, src/peptide-guide-articles.mjs and src/clinic-facts.mjs.
import { clinicPhone } from './clinic-facts.mjs';

export const peptideTherapyExplainedArticle = Object.freeze({
  slug: '/blog/what-peptide-therapy-is-and-is-not/',
  status: 'published',
  editorialType: 'clinical-owner-standing-approval',
  title: 'What Peptide Therapy Is and Is Not | Merrillville | Apex',
  description: 'Peptide therapy explained for Northwest Indiana: what peptides are, which are FDA-approved, what compounded means, and a warning for tested athletes.',
  eyebrow: 'Peptide guide',
  readTime: '5 minute read',
  h1: 'What peptide therapy is, and what it is not',
  intro: 'Peptide therapy means using a peptide, a short chain of amino acids, as a prescribed medicine. That covers a lot of ground. Insulin is a peptide with a century of use behind it. BPC-157 is a peptide too, and it has never been approved by the FDA.\n\nSo the honest answer to “do peptides work?” is that it depends on which one, and for what. This guide sorts out the difference, explains what “compounded” means and covers what tested athletes need to know first.',
  excerpt: 'Peptides range from insulin to BPC-157. What the word means, which ones are FDA-approved, what compounded means and who should be careful.',
  published: '2026-12-21',
  modified: '2026-12-21',
  richText: true,
  category: 'Peptide Therapy',
  author: 'Apex Wellness Editorial Team',
  heroImage: null,
  relatedService: { label: 'Explore peptide therapy', href: '/peptide-therapy/' },
  sections: [
    {
      heading: 'What is a peptide?',
      paragraphs: [
        'A peptide is a short chain of amino acids, the same building blocks that make up proteins. Your body makes many of its own and uses them as signals. Insulin is one example.',
        'Peptides have been medicines for a long time. Insulin became the first commercial peptide drug in 1923. A 2022 scientific review counted more than 80 peptide drugs approved worldwide, including the GLP-1 medicines now widely used for diabetes and weight.'
      ]
    },
    {
      heading: 'Two very different groups',
      paragraphs: [
        'When a clinic says “peptide therapy,” it could mean either of these:'
      ],
      bullets: [
        'FDA-approved peptide medicines. These went through clinical trials for a specific use, and the FDA reviewed their safety, effectiveness and manufacturing before they were sold.',
        'Compounded peptides. These are prepared by a pharmacy for one patient from a prescription. BPC-157, TB-500 and the sermorelin prescribed today all fall here.'
      ]
    },
    {
      heading: 'What “compounded” means',
      paragraphs: [
        'Compounded peptides are not FDA-approved. The FDA puts it plainly: it does not review compounded drugs for safety, effectiveness or quality before they reach patients. That is true of every compounded drug, not only peptides.',
        'It also means the research is thinner. Sermorelin was once an approved drug and has small studies in adults, which we covered in [our sermorelin guide](/blog/sermorelin-what-it-is-what-to-expect/). For BPC-157, most of what is known comes from animal studies, and human research is at an early stage. Our [BPC-157 guide](/blog/bpc-157-what-the-evidence-shows/) walks through it.',
        'For several of these peptides, the FDA has said it lacks enough human safety information to know whether they could cause harm. It has also noted that injected peptides can sometimes trigger an immune reaction, and that impurities from how a product is made are part of that risk.'
      ]
    },
    {
      heading: 'Where the rules stand in December 2026',
      paragraphs: [
        'The rules have been moving. On October 30, 2026, the Department of Health and Human Services published a draft interim policy covering six peptides, including BPC-157 and TB-500. Under it, a state-licensed pharmacy may compound them when set conditions are met. Among the conditions:'
      ],
      bullets: [
        'A prescription written for a specific patient.',
        'An ingredient from an FDA-registered manufacturer, with a certificate of analysis showing it was tested for identity, purity, potency and contaminants.',
        'One of the listed peptides per product, not a pre-mixed blend.',
        'A label stating that it is a compounded drug.'
      ],
      paragraphsAfterBullets: ['The policy says in its own words that compounded drugs are not FDA-approved. It is not an approval, and it can change. We follow the current rules.']
    },
    {
      heading: 'What peptide therapy is not',
      bullets: [
        'It is not a vial from a website. Peptides sold online as “research use only” are not made for people, and what is in the vial is often unknown.',
        'It is not a proven fix. Where human studies are limited, nobody can honestly promise a result.',
        'It is not a substitute for physical therapy, sleep, strength training or treating the cause of a problem.',
        'It is not right for everyone. That includes anyone pregnant or breastfeeding and anyone with active cancer or a history of it.'
      ]
    },
    {
      heading: 'Why most peptides are injections',
      paragraphs: [
        'Digestive enzymes in the stomach and intestine break peptides down, and the body clears them quickly. That is why most peptide medicines are given as a small injection under the skin, and why an oral form needs a special formulation to work.'
      ]
    },
    {
      heading: 'If you compete in a tested sport',
      paragraphs: [
        'Read this before anything else. The U.S. Anti-Doping Agency says many of these peptides are prohibited in sport. BPC-157 is banned as a non-approved substance, and sermorelin is prohibited as well. A prescription does not change that, and USADA says an exemption for either is unlikely to be approved.',
        'If you are a college, professional or masters athlete who can be tested, check your sport’s rules and Global DRO before starting any peptide, and tell us at your visit.'
      ]
    },
    {
      heading: 'How peptide therapy works at Apex',
      paragraphs: [
        'At Apex Wellness in Merrillville, [peptide therapy](/peptide-therapy/) starts with an in-person visit with Shanon Mekola, our family nurse practitioner. She goes over your history, your goals and what you already take, and labs are drawn when they are clinically appropriate.',
        'If a peptide fits, it is prescribed in your name and prepared by a state-licensed compounding pharmacy. If the evidence for what you are asking about is thin, she will say so, and sometimes the better answer is something else entirely.',
        `Apex is cash-pay, and a first visit with labs is $49. For anything beyond that, call ${clinicPhone.display} for pricing.`
      ]
    },
    {
      heading: 'Booking a visit in Northwest Indiana',
      paragraphs: [
        `We are at 8550 Broadway, Suite B, open Wednesday, Thursday and Friday from 11 a.m. to 5 p.m. and Saturday from 9 a.m. to 1 p.m. You can [book online](/founding-patients/) or call ${clinicPhone.display}. Bring your questions, including the skeptical ones.`
      ]
    }
  ],
  sources: [
    { label: 'Signal Transduction and Targeted Therapy (2022): Therapeutic peptides, current applications and future directions', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8844085/' },
    { label: 'U.S. Food and Drug Administration: Compounding and the FDA, questions and answers', href: 'https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers' },
    { label: 'U.S. Food and Drug Administration: Certain bulk drug substances for use in compounding that may present significant safety risks', href: 'https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks' },
    { label: 'Federal Register (October 30, 2026): HHS notice of a draft enforcement discretion policy for compounding certain peptides', href: 'https://www.govinfo.gov/content/pkg/FR-2026-10-30/html/2026-22192.htm' },
    { label: 'U.S. Department of Health and Human Services: Interim enforcement discretion policy for 503A compounding with certain peptides', href: 'https://www.hhs.gov/sites/default/files/hhs-503a-peptide-enforcement-discretion-policy.pdf' },
    { label: 'U.S. Anti-Doping Agency: BPC-157, experimental peptide prohibited', href: 'https://www.usada.org/spirit-of-sport/bpc-157-peptide-prohibited/' },
    { label: 'U.S. Anti-Doping Agency: What athletes need to know about sermorelin', href: 'https://www.usada.org/spirit-of-sport/athletes-know-sermorelin/' },
    { label: 'Apex Wellness: Peptide Therapy', href: 'https://apexwellnessnwi.com/peptide-therapy/' }
  ],
  disclaimerHeading: 'About this article',
  disclaimer: 'This article provides general educational information and is not medical advice, diagnosis, or treatment. Individual risks and treatment decisions require evaluation by a qualified healthcare professional. Apex Wellness does not provide urgent or emergency care. Call 911 or go to the nearest emergency department for a medical emergency.',
  editorialNote: 'Prepared by the Apex Wellness Editorial Team as part of our peptide guide series. Facts are attributed to the linked sources and were checked on December 21, 2026. Rules for compounded peptides are changing, so check the date. No individual clinician review is claimed.',
  ctaBody: 'Read about peptide therapy at Apex.'
});
