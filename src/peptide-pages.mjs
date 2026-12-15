import { callForPricing } from './clinic-facts.mjs';

// Peptide therapy pages, added November 17, 2026 at the owner's request.
// Regulatory basis checked November 17, 2026:
// - HHS interim enforcement discretion policy for 503A compounding of six peptides, including BPC-157 and TB-500
//   (Federal Register, FR Doc. 2026-22192, published October 30, 2026). It is not FDA approval, it requires a
//   single active ingredient per compounded product, and it allows TB-500 only by injection.
// - Sermorelin and gonadorelin are compounded under a patient-specific prescription.
// Copy rules for these pages: no outcome promises, no "FDA approved", "legal" or "legalized" wording, and no peptide
// names on the Google Ads landing pages (/founding-patients/ and the booking pages). See tests/static-site.test.mjs.

const bookingCta = Object.freeze({ label: 'Book online', href: '/founding-patients/' });
const ctaNote = 'Peptides are prescribed only after a visit, if they fit your goals and health history.';

const compoundedNote =
  'Compounded peptides are not FDA-approved. If one is prescribed, a state-licensed compounding pharmacy prepares it for you, with a prescription in your name.';

const athleteFaq = Object.freeze({
  question: 'I compete in a tested sport. Does that matter?',
  answer: 'Yes. Many peptides, including BPC-157, TB-500, sermorelin and gonadorelin, are on the World Anti-Doping Agency prohibited list. Tell us at your visit if you are drug tested.'
});

const costFaq = Object.freeze({
  question: 'What does it cost?',
  answer: `Apex is cash-pay. Peptide prices depend on what is prescribed. ${callForPricing.sentence} Your first visit and labs are part of the $49 opening offer while it lasts.`
});

const finalSection = (heading) => ({
  type: 'prelaunch',
  heading,
  eyebrow: '8550 Broadway, Suite B · Merrillville',
  body: 'Start with a first visit. We review your goals, history and labs, then talk through whether a peptide makes sense.',
  cta: bookingCta
});

// SEO, December 14, 2026: each peptide page links its long-form guide article, since page copy cannot hold inline links.
const guideLinks = (items) => ({
  type: 'linkCards',
  eyebrow: 'Peptide guide',
  heading: 'Go deeper on the research.',
  items
});
const guide = {
  bpc157: { title: 'BPC-157: what the evidence shows', body: 'Where BPC-157 came from, how researchers think it works and what animal and early human studies found.', label: 'Read the BPC-157 guide', href: '/blog/bpc-157-what-the-evidence-shows/' },
  tb500: { title: 'TB-500 vs. thymosin beta-4', body: 'How TB-500 relates to the protein it comes from and what has been studied so far.', label: 'Read the TB-500 guide', href: '/blog/tb-500-vs-thymosin-beta-4/' },
  wolverine: { title: 'The Wolverine stack, explained', body: 'Why BPC-157 and TB-500 are discussed together and what research covers each one.', label: 'Read the Wolverine stack guide', href: '/blog/wolverine-stack-bpc-157-tb-500/' },
  sermorelin: { title: 'Sermorelin: what the research says', body: 'Its history as a medicine, the adult studies and how it compares with other growth hormone peptides.', label: 'Read the sermorelin guide', href: '/blog/sermorelin-what-it-is-what-to-expect/' },
  ipamorelin: { title: 'Ipamorelin and CJC-1295, explained', body: 'A pairing often discussed alongside sermorelin, and what the human studies show.', label: 'Read the ipamorelin guide', href: '/blog/ipamorelin-cjc-1295-explained/' },
  gonadorelin: { title: 'Gonadorelin vs. hCG', body: 'How the two compare in men’s hormone care, with the research on each.', label: 'Read the gonadorelin guide', href: '/blog/gonadorelin-vs-hcg-on-trt/' }
};

const morePeptides = (exclude) => ({
  type: 'linkCards',
  eyebrow: 'Peptide therapy at Apex',
  heading: 'More peptide pages.',
  items: [
    { title: 'Peptide therapy overview', body: 'What peptides are, how a visit works and what to know first.', label: 'Read the overview', href: '/peptide-therapy/' },
    { title: 'BPC-157', body: 'The peptide most often asked about for tendon, ligament and gut recovery.', label: 'Read about BPC-157', href: '/peptide-therapy/bpc-157/' },
    { title: 'TB-500', body: 'A fragment of thymosin beta-4, asked about for soft-tissue recovery.', label: 'Read about TB-500', href: '/peptide-therapy/tb-500/' },
    { title: 'The Wolverine stack', body: 'BPC-157 and TB-500 used together. What that means in practice.', label: 'Read about the Wolverine stack', href: '/peptide-therapy/wolverine-stack/' },
    { title: 'Sermorelin', body: 'A peptide that prompts the body to release its own growth hormone.', label: 'Read about sermorelin', href: '/peptide-therapy/sermorelin/' },
    { title: 'Gonadorelin', body: 'A peptide used in men’s hormone care to support the body’s own signals.', label: 'Read about gonadorelin', href: '/peptide-therapy/gonadorelin/' }
  ].filter((item) => item.href !== exclude)
});

export const peptideHubPage = {
  slug: '/peptide-therapy/',
  modified: '2026-12-14',
  navLabel: 'Peptide Therapy',
  title: 'Peptide Therapy Northwest Indiana | Merrillville | Apex Wellness',
  description: 'Peptide therapy in Merrillville for Northwest Indiana: BPC-157, TB-500, sermorelin, ipamorelin, GHK-Cu and more, prescribed after an in-person visit at Apex Wellness.',
  eyebrow: 'Peptide therapy · Merrillville, Indiana',
  h1: 'Peptide therapy in Merrillville for Northwest Indiana. Prescribed after a real visit.',
  intro: 'Peptides are short chains of amino acids, the same building blocks as proteins. They have become popular for recovery, sleep, body composition, skin and hormone care, and the research on them is moving quickly. At Apex Wellness in Merrillville, peptide therapy for Northwest Indiana starts with an in-person visit, your history and labs, and a plan built around your goals. Patients come from Crown Point, Schererville, Hobart, Munster, Valparaiso and across Lake and Porter counties.',
  heroImage: 'consultation',
  cta: bookingCta,
  ctaNote,
  sections: [
    {
      type: 'options',
      eyebrow: 'Peptides we discuss',
      heading: 'The peptides people ask us about.',
      items: [
        { title: 'BPC-157', body: 'Asked about for tendon, ligament, joint and gut recovery, with a large body of animal research behind it.' },
        { title: 'TB-500', body: 'A fragment of thymosin beta-4, asked about for soft-tissue recovery. Given by injection.' },
        { title: 'Wolverine stack', body: 'The nickname for BPC-157 and TB-500 used together, each as its own prescription.' },
        { title: 'Sermorelin', body: 'Prompts the pituitary gland to release the body’s own growth hormone.' },
        { title: 'Gonadorelin', body: 'Used in men’s hormone care to support the body’s own hormone signals.' },
        { title: 'Ipamorelin & CJC-1295', body: 'A pairing studied for prompting the body’s own growth hormone release, often discussed alongside sermorelin.' },
        { title: 'GHK-Cu', body: 'A copper peptide found naturally in the body, studied for skin, collagen and hair.' },
        { title: 'PT-141', body: 'Bremelanotide, studied for low sexual desire. A brand-name form is approved for certain premenopausal women.' }
      ],
      note: compoundedNote
    },
    {
      type: 'steps',
      eyebrow: 'How it works',
      heading: 'A visit first. Then a decision.',
      items: [
        { title: 'Talk it through', body: 'Your goals, injuries or symptoms, medications and health history.' },
        { title: 'Check the basics', body: 'Labs as clinically appropriate, so the plan rests on more than a hunch.' },
        { title: 'Decide together', body: 'If a peptide fits, you get the plan, the cost and how to use it safely. If it does not, we say so.' },
        { title: 'Follow up', body: 'We check how it is going and whether the plan should change or stop.' }
      ]
    },
    {
      type: 'detail',
      eyebrow: 'The research',
      heading: 'Where the research stands today.',
      body: 'Sermorelin and gonadorelin have a long history in medicine. BPC-157 and TB-500 are newer to clinics, with a large body of animal research and early human reports that researchers are now building on with larger studies. Peptides work best as one part of a bigger plan that includes sleep, strength training, nutrition and rehab, and your plan is reviewed at each follow-up so it keeps fitting your goals. Our peptide guide articles go deeper on each one, with the studies linked.'
    },
    {
      type: 'detail',
      eyebrow: 'Why it matters where they come from',
      heading: 'Pharmacy-prepared, not “research chemicals.”',
      body: 'Peptides sold online as “research use only” are not made for people, and what is in the vial is often unknown. Apex prescribes peptides only through state-licensed compounding pharmacies, for a named patient, with sourcing and quality records. In October 2026 HHS set out conditions under which pharmacies may compound BPC-157 and TB-500. That policy is not FDA approval, and these peptides remain unapproved drugs.'
    },
    {
      type: 'faq',
      heading: 'Peptide questions, answered.',
      items: [
        { question: 'Are peptides FDA-approved?', answer: 'The compounded peptides discussed on these pages are not FDA-approved. Sermorelin was once sold as an approved drug and was withdrawn by its maker. BPC-157 and TB-500 have never been approved.' },
        { question: 'Do I need a visit to get a peptide?', answer: 'Yes. A prescription requires an evaluation, and some people should not use certain peptides. That includes anyone pregnant or breastfeeding and anyone with active cancer or a history of it.' },
        { question: 'How are peptides taken?', answer: 'Most are small injections under the skin, which we show you how to do. BPC-157 can also be prepared as an oral or topical form. TB-500 is injection only.' },
        athleteFaq,
        costFaq,
        { question: 'Can I use peptides alongside weight or hormone care?', answer: 'Sometimes. Tell us everything you take, including supplements and anything bought online, so we can check for overlap and interactions.' }
      ]
    },
    finalSection('Curious about peptides? Start with a visit.'),
    morePeptides('/peptide-therapy/')
  ]
};

export const bpc157Page = {
  slug: '/peptide-therapy/bpc-157/',
  modified: '2026-12-14',
  navLabel: 'BPC-157',
  navParent: '/peptide-therapy/',
  title: "BPC-157 in Merrillville, IN | Peptide Therapy | Apex Wellness",
  description: "BPC-157 peptide therapy in Merrillville, Indiana. What it is, how it is thought to work, what research has explored and how a visit and plan work at Apex.",
  eyebrow: 'Peptide therapy · BPC-157',
  h1: "BPC-157 in Merrillville. A recovery peptide, explained.",
  intro: "BPC-157 is a lab-made peptide of 15 amino acids, based on a protein first found in human stomach juice. It is one of the most asked-about peptides for recovery from tendon, ligament and muscle injuries and for gut health, with a large body of animal research behind it. At Apex Wellness in Merrillville, BPC-157 for Northwest Indiana starts with a visit, your history and a plan built around your goals.",
  heroImage: 'clinic',
  cta: bookingCta,
  ctaNote,
  sections: [
    {
      "type": "detail",
      "eyebrow": "What it is",
      "heading": "A peptide with roots in gut research.",
      "body": "The letters BPC stand for body protection compound. Researchers at the University of Zagreb in Croatia first made the 15-amino-acid fragment in the early 1990s, building on a protein reported in human stomach juice. Given that origin, early research focused on the lining of the stomach and gut, and it later widened to tendons, ligaments, muscle and bone. In research papers you may also see it called PL 14736."
    },
    {
      "type": "options",
      "eyebrow": "Why people ask about it",
      "heading": "What brings people to BPC-157.",
      "items": [
        {
          "title": "Tendon & ligament injuries",
          "body": "Elbows, shoulders, knees and Achilles tendons that are slow to settle."
        },
        {
          "title": "Muscle strains",
          "body": "Training injuries that keep coming back, and getting back to activity."
        },
        {
          "title": "Knee & joint discomfort",
          "body": "Knee pain was the focus of one of the first published human reports."
        },
        {
          "title": "Gut comfort",
          "body": "BPC-157 was first studied for the lining of the stomach and gut."
        }
      ],
      "note": "In animal studies, BPC-157 has been linked to faster healing of tendon, ligament, muscle and gut tissue, and early human reports are encouraging. Controlled human trials are the next step in the research."
    },
    {
      "type": "detail",
      "eyebrow": "How it is thought to work",
      "heading": "Blood flow and repair signals.",
      "body": "Most of what is known about how BPC-157 works comes from animal and cell studies. Researchers have linked it to new blood vessel growth, to the body’s nitric oxide system, which helps regulate blood flow, and to lower levels of inflammatory messengers. In tendon cells grown in the lab, it was linked to more growth hormone receptors and to signals that help repair cells spread and move. Together, these findings are why researchers are so interested in it for slow-healing soft tissue."
    },
    {
      "type": "detail",
      "eyebrow": "What research has explored",
      "heading": "Dozens of animal studies, early human reports.",
      "body": "A 2025 systematic review found 36 studies of BPC-157 for muscle, tendon, ligament and bone problems, 35 of them in animals or cells, and those studies generally reported faster or more complete healing. In people, three small reports have been published: a knee pain chart review, a pilot study in a painful bladder condition and a safety study in two healthy adults. People in the first two reported relief or improvement, and no serious side effects were reported in any of them. Our peptide guide article on BPC-157 walks through each study in more detail."
    },
    {
      "type": "steps",
      "eyebrow": "How it works at Apex",
      "heading": "From first visit to follow-up.",
      "items": [
        {
          "title": "Talk it through",
          "body": "Your injury or symptoms, what you have tried, your medications and health history, and whether imaging or an orthopedic opinion should come first."
        },
        {
          "title": "Check the basics",
          "body": "Labs as clinically appropriate, so the plan fits your overall health picture."
        },
        {
          "title": "Build the plan",
          "body": "If BPC-157 fits, your clinician sets the form, dose and schedule, shows you how to use it and explains what to watch for."
        },
        {
          "title": "Check in",
          "body": "A planned follow-up to review how you are doing and decide together whether to continue, adjust or stop."
        }
      ]
    },
    {
      "type": "detail",
      "eyebrow": "Forms",
      "heading": "Injection, oral or topical.",
      "body": "BPC-157 can be prepared by a compounding pharmacy as an injection under the skin or into muscle, as an oral form or as a topical. Oral forms get attention because lab testing found that BPC-157 resists breakdown in stomach juice. Which form fits depends on your goal and the area involved, and your clinician walks you through the options at your visit."
    },
    {
      "type": "detail",
      "eyebrow": "Sourcing and quality",
      "heading": "Pharmacy-prepared, not FDA-approved.",
      "body": "BPC-157 is a compounded peptide and is not FDA-approved. Under an October 2026 HHS policy, state-licensed pharmacies may compound it under strict sourcing, testing and labeling conditions. Apex prescribes it only that way, with a prescription in your name, and never from sellers of “research use only” products, which are not made for people. Your pharmacy label includes storage directions, and our team is glad to answer handling questions."
    },
    {
      "type": "detail",
      "eyebrow": "The bigger picture",
      "heading": "One part of a recovery plan.",
      "body": "BPC-157 is one piece of a bigger plan. A clear diagnosis, the right kind of loading with a physical therapist, good sleep and enough protein do a lot of the work in any recovery, and your plan is built to fit alongside them. If you work with a physical therapist or coach, bring their notes to your visit. Patients come to our Merrillville clinic from Crown Point, Schererville, Hobart, Munster, Valparaiso and across Northwest Indiana."
    },
    {
      "type": "faq",
      "heading": "BPC-157 questions.",
      "items": [
        {
          "question": "What are the side effects of BPC-157?",
          "answer": "The published human studies reported no serious side effects. FDA has received a small number of reports, such as swelling at an injection site. As with any injected peptide, an immune reaction is possible, which is one reason pharmacy quality matters. Long-term studies in people are still to come, and we go over what to watch for before you start."
        },
        {
          "question": "Who should not use BPC-157?",
          "answer": "Because it is linked to new blood vessel growth in research, it is not for anyone with active cancer or a history of it. It is also not for anyone pregnant or breastfeeding. Tell us about every medication and supplement you take, including anything bought online."
        },
        {
          "question": "How long is a course?",
          "answer": "Your clinician sets a defined course with a check-in rather than open-ended use. The length depends on your goal and how you respond, and the plan is reviewed at each follow-up."
        },
        {
          "question": "How is BPC-157 different from TB-500?",
          "answer": "BPC-157 is based on a protein found in stomach juice and is linked mainly to blood vessel growth and repair signaling. TB-500 is a short piece of thymosin beta-4, a repair protein found throughout the body, and is linked to cell movement. Some people use the two together, a pairing often called the Wolverine stack."
        },
        {
          "question": "Do I still need physical therapy?",
          "answer": "Usually, yes. Peptides are one part of the plan. Rehab, load management and an orthopedic evaluation when an injury needs one still matter, and we help you fit them together."
        },
        athleteFaq,
        costFaq
      ]
    },
    finalSection('Dealing with a nagging injury? Let’s talk it through.'),
    guideLinks([guide.bpc157, guide.wolverine]),
    morePeptides('/peptide-therapy/bpc-157/')
  ]
};

export const tb500Page = {
  slug: '/peptide-therapy/tb-500/',
  modified: '2026-12-14',
  navLabel: 'TB-500',
  navParent: '/peptide-therapy/',
  title: "TB-500 in Merrillville, IN | Peptide Therapy | Apex Wellness",
  description: "TB-500 peptide therapy in Merrillville, Indiana. What this thymosin beta-4 fragment is, how it is thought to work, what research shows and how a visit works.",
  eyebrow: 'Peptide therapy · TB-500',
  h1: "TB-500 in Merrillville. A closer look at a repair peptide.",
  intro: "TB-500 is a lab-made fragment of thymosin beta-4, a natural protein the body uses in tissue repair and cell movement. People ask about it for muscle, tendon and soft-tissue recovery, often together with BPC-157. At Apex Wellness in Merrillville, TB-500 for Northwest Indiana starts with a visit and a plan built around your goals and your training.",
  heroImage: 'clinic',
  cta: bookingCta,
  ctaNote,
  sections: [
    {
      "type": "detail",
      "eyebrow": "What it is",
      "heading": "A short piece of a natural repair protein.",
      "body": "Thymosin beta-4 is a 43-amino-acid protein first isolated from the thymus. It is found in many cell types and in body fluids such as blood, saliva, tears and wound fluid. TB-500 is a synthetic seven-amino-acid piece of it, matching the stretch that binds actin, a protein cells rely on to change shape and move. The two are related but are not the same substance, and TB-500 is a common name rather than an official drug name."
    },
    {
      "type": "options",
      "eyebrow": "Why people ask about it",
      "heading": "What brings people to TB-500.",
      "items": [
        {
          "title": "Soft-tissue recovery",
          "body": "Muscle and tendon injuries, especially ones that keep flaring."
        },
        {
          "title": "Training recovery",
          "body": "Active adults who want to keep moving while an injury settles."
        },
        {
          "title": "Pairing with BPC-157",
          "body": "The two are often discussed together. See the Wolverine stack page."
        }
      ],
      "note": "Full-length thymosin beta-4 has been studied in people and was well tolerated, and TB-500 has been studied in the lab and in animals. Human trials of TB-500 itself are the next step in the research."
    },
    {
      "type": "detail",
      "eyebrow": "How it is thought to work",
      "heading": "Helping repair cells move.",
      "body": "Healing depends on cells moving into damaged tissue, and cells move by reshaping an internal scaffolding made of actin. Thymosin beta-4 binds actin, and researchers describe it as promoting cell migration and cell survival and as calming inflammation. In a study in older mice, a short peptide matching its actin-binding region improved wound closure and collagen content, which is part of why the fragment draws interest. In other animal studies, thymosin beta-4 has been linked to faster healing in eye injury models and to less scarring in the skin, heart and other organs."
    },
    {
      "type": "detail",
      "eyebrow": "What research has explored",
      "heading": "Human studies of the parent protein.",
      "body": "Thymosin beta-4 has been given by IV to healthy volunteers in safety studies of 40 and 84 people, and it was well tolerated with no serious side effects. As eye drops, it was tested in a late-stage trial for a slow-healing eye surface condition. At the main checkpoint, 6 of 10 patients on the drops had healed completely compared with 1 of 8 on placebo, a difference just short of statistical significance, and the authors called for a larger study. Our peptide guide article on TB-500 and thymosin beta-4 covers the research in more depth."
    },
    {
      "type": "steps",
      "eyebrow": "How it works at Apex",
      "heading": "From first visit to follow-up.",
      "items": [
        {
          "title": "Talk it through",
          "body": "What happened, how long it has lasted, your training, medications and health history."
        },
        {
          "title": "Check the basics",
          "body": "Labs as clinically appropriate, and whether the injury needs imaging or an orthopedic opinion first."
        },
        {
          "title": "Build the plan",
          "body": "If TB-500 fits, on its own or with BPC-157, your clinician sets the dose and schedule and shows you how to inject safely."
        },
        {
          "title": "Check in",
          "body": "A planned follow-up to decide together whether to continue, adjust or stop."
        }
      ]
    },
    {
      "type": "detail",
      "eyebrow": "How it is given",
      "heading": "Injection only, for a set course.",
      "body": "TB-500 is given as a small injection under the skin or into muscle. The October 2026 HHS policy covers compounding it for injection, so it is not prepared as a pill or cream. Your clinician sets the dose, schedule and length of the course, with a check-in before anything continues. We show you how to inject and how to store the vial as the pharmacy label directs."
    },
    {
      "type": "detail",
      "eyebrow": "Sourcing and quality",
      "heading": "Pharmacy-prepared, not FDA-approved.",
      "body": "TB-500 is a compounded peptide and is not FDA-approved. Under an October 2026 HHS policy, state-licensed pharmacies may compound it for injection under strict sourcing, testing and labeling conditions. Apex prescribes it only that way, with a prescription in your name. Products sold online as “research use only” are not made for people, and what is in the vial is often unknown."
    },
    {
      "type": "detail",
      "eyebrow": "The bigger picture",
      "heading": "Built around your recovery.",
      "body": "TB-500 is one part of a recovery plan that also includes rehab, the right training load, sleep and enough protein. If you work with a physical therapist or coach, bring their notes so the plan lines up with your rehab. Patients drive to our Merrillville clinic from Crown Point, Schererville, Hobart, Munster and Valparaiso."
    },
    {
      "type": "faq",
      "heading": "TB-500 questions.",
      "items": [
        {
          "question": "Is TB-500 the same as thymosin beta-4?",
          "answer": "Not exactly. TB-500 is a short synthetic piece of thymosin beta-4, matching the region that binds actin and is thought to drive much of its repair activity. The human studies so far used the full-length protein."
        },
        {
          "question": "What are the side effects?",
          "answer": "Reported effects include injection-site irritation, tiredness and headache. Full-length thymosin beta-4 was well tolerated in human studies. As with any injected peptide, an immune reaction is possible, which is why pharmacy quality matters, and we go over what to watch for before you start."
        },
        {
          "question": "Who should not use TB-500?",
          "answer": "Because thymosin beta-4 is linked to new blood vessel growth in research, TB-500 is not for anyone with active cancer or a history of it. It is also not for anyone pregnant or breastfeeding."
        },
        {
          "question": "Can TB-500 be used with BPC-157?",
          "answer": "Yes. The two can be prescribed during the same period, each as its own product. That pairing is often called the Wolverine stack, and your clinician can help you decide whether one or both fits your goals."
        },
        {
          "question": "How is TB-500 different from BPC-157?",
          "answer": "TB-500 is a piece of thymosin beta-4, a repair protein found throughout the body, and is linked mainly to cell movement. BPC-157 is based on a protein found in stomach juice and is linked mainly to blood vessel growth. Because they are thought to work in different ways, some people ask about using both."
        },
        {
          "question": "Why is TB-500 injection only?",
          "answer": "The October 2026 HHS conditions for compounding TB-500 cover injection, so that is the form Apex prescribes. We walk you through the technique at your visit so you feel comfortable doing it at home."
        },
        athleteFaq,
        costFaq
      ]
    },
    finalSection('Want to know if TB-500 fits? Book a visit.'),
    guideLinks([guide.tb500, guide.wolverine]),
    morePeptides('/peptide-therapy/tb-500/')
  ]
};

export const wolverineStackPage = {
  slug: '/peptide-therapy/wolverine-stack/',
  modified: '2026-12-14',
  navLabel: 'Wolverine stack',
  navParent: '/peptide-therapy/',
  title: "Wolverine Stack (BPC-157 + TB-500) in Merrillville, IN | Apex Wellness",
  description: "The Wolverine stack is BPC-157 and TB-500 used together. How each is thought to work, what research covers and how Apex Wellness in Merrillville plans it.",
  eyebrow: 'Peptide therapy · Wolverine stack',
  h1: "The Wolverine stack in Merrillville. Two recovery peptides, one plan.",
  intro: "The Wolverine stack is the popular name for using BPC-157 and TB-500 together for injury and training recovery. The nickname nods to the comic book hero known for healing fast. In practice it is two separate peptides, each with its own research, brought together in one plan with your clinician. At Apex Wellness in Merrillville, it starts with a visit for patients across Northwest Indiana.",
  heroImage: 'clinic',
  cta: bookingCta,
  ctaNote,
  sections: [
    {
      "type": "options",
      "eyebrow": "What it is",
      "heading": "Two peptides, two prescriptions.",
      "items": [
        {
          "title": "BPC-157",
          "body": "A 15-amino-acid peptide based on a protein found in stomach juice, studied in animals for tendon, ligament, muscle and gut healing."
        },
        {
          "title": "TB-500",
          "body": "A short piece of thymosin beta-4, a natural protein the body uses in cell movement and tissue repair."
        },
        {
          "title": "Kept separate",
          "body": "Each is compounded as its own product, which makes it easy to adjust one without changing the other."
        }
      ],
      "note": "Both peptides are compounded and not FDA-approved. Each has its own research, and controlled trials of the pairing are the next step."
    },
    {
      "type": "detail",
      "eyebrow": "Why pair them",
      "heading": "Two different roles in repair.",
      "body": "The idea behind the stack is that the two peptides may support recovery in complementary ways. In animal and cell studies, BPC-157 is linked mainly to new blood vessel growth and to the nitric oxide system, which helps regulate blood flow. Thymosin beta-4, the protein TB-500 is modeled on, binds actin and is described by researchers as promoting cell migration and calming inflammation. Put simply, one is thought to support blood supply to healing tissue and the other the movement of repair cells, a hypothesis that human trials of the pairing would test directly."
    },
    {
      "type": "detail",
      "eyebrow": "What research has explored",
      "heading": "Each peptide studied on its own.",
      "body": "BPC-157 has dozens of animal studies behind it and three early human reports. Full-length thymosin beta-4 has been given to healthy volunteers in safety studies and was well tolerated. The pairing itself has a small but encouraging start: in a 2021 knee pain chart review, four patients received BPC-157 together with thymosin beta-4, and three reported improvement. Our peptide guide article on the Wolverine stack walks through the research in more depth."
    },
    {
      "type": "options",
      "eyebrow": "Who asks about it",
      "heading": "What brings people to the stack.",
      "items": [
        {
          "title": "Stubborn tendon problems",
          "body": "Achilles, elbow, shoulder and knee issues that are slow to settle."
        },
        {
          "title": "Recurring strains",
          "body": "Muscle injuries that flare each time training picks back up."
        },
        {
          "title": "Staying active",
          "body": "Active adults who want a recovery plan that fits their training and rehab."
        }
      ],
      "note": "One peptide, both or neither may fit. Your clinician helps you decide at your visit, based on the injury, your goals and your health history."
    },
    {
      "type": "steps",
      "eyebrow": "How Apex approaches it",
      "heading": "One injury, one plan, a clear check-in.",
      "items": [
        {
          "title": "Look at the injury",
          "body": "What happened, how long it has lasted and whether it needs imaging or an orthopedic opinion first."
        },
        {
          "title": "Decide on one or both",
          "body": "Sometimes one peptide fits the goal on its own, and sometimes both do. We talk through which makes sense for you."
        },
        {
          "title": "Set the course",
          "body": "Your clinician sets the sequence, dose and schedule, shows you how to inject safely and explains what to watch for. Starting one peptide before the other can make it easier to see how you respond to each."
        },
        {
          "title": "Check in",
          "body": "Continue, adjust or stop, based on how you are doing."
        }
      ]
    },
    {
      "type": "detail",
      "eyebrow": "Sourcing and quality",
      "heading": "Two pharmacy-prepared products.",
      "body": "Compounded peptides are not FDA-approved. Under an October 2026 HHS policy, state-licensed pharmacies may compound BPC-157 and TB-500 under strict sourcing, testing and labeling conditions, with one active ingredient per product and TB-500 by injection. Apex prescribes each peptide separately through a licensed compounding pharmacy, with a prescription in your name. Pre-mixed blends sold online as “research use only” are not made for people, and Apex does not use them."
    },
    {
      "type": "detail",
      "eyebrow": "The bigger picture",
      "heading": "Peptides plus the basics.",
      "body": "The stack sits alongside the basics that drive any recovery: a clear diagnosis, the right kind of loading with a physical therapist, sleep and enough protein. If you work with a physical therapist, trainer or coach, bring their notes so the plan lines up with your rehab and training load. Patients come to our Merrillville clinic from Crown Point, Schererville, Hobart, Munster and Valparaiso."
    },
    {
      "type": "faq",
      "heading": "Wolverine stack questions.",
      "items": [
        {
          "question": "Why is it called the Wolverine stack?",
          "answer": "It is a popular nickname, after the comic book character known for healing fast. In the clinic we simply call it BPC-157 and TB-500 used during the same period."
        },
        {
          "question": "Is it one injection or two?",
          "answer": "Two. Each peptide is compounded as its own product with a single active ingredient, so the stack is prescribed as two separate products rather than one pre-mixed vial."
        },
        {
          "question": "Is it safe to combine them?",
          "answer": "Each peptide has its own safety picture. No serious side effects were reported in the published BPC-157 human reports, and full-length thymosin beta-4 was well tolerated in volunteers. A safety study of the combination is still to come, which is why the plan starts with a visit, a defined course and a check-in."
        },
        {
          "question": "Who should not use the stack?",
          "answer": "Both peptides are linked to new blood vessel growth in research, so the stack is not for anyone with active cancer or a history of it, or for anyone pregnant or breastfeeding."
        },
        {
          "question": "How long does a course last?",
          "answer": "Your clinician sets a defined course for each peptide with a check-in, rather than open-ended use. The length depends on the injury, your goals and how you respond."
        },
        {
          "question": "Can I keep training while I use it?",
          "answer": "That depends on the injury. Your physical therapist or coach guides training load while it settles, and the peptide plan is built to fit around your rehab rather than replace it."
        },
        {
          "question": "What should I bring to my first visit?",
          "answer": "A list of your medications and supplements, including anything bought online, any imaging reports or physical therapy notes, and your questions about one peptide versus both."
        },
        {
          "question": "Do I have to use both?",
          "answer": "No. Some plans use one peptide and some use both. Your clinician helps you decide whether one, both or neither fits your goals, and the plan can change at each check-in."
        },
        athleteFaq,
        costFaq
      ]
    },
    finalSection('Hurt and tired of waiting? Start with a visit.'),
    guideLinks([guide.wolverine, guide.bpc157, guide.tb500]),
    morePeptides('/peptide-therapy/wolverine-stack/')
  ]
};

export const sermorelinPage = {
  slug: '/peptide-therapy/sermorelin/',
  modified: '2026-12-14',
  navLabel: 'Sermorelin',
  navParent: '/peptide-therapy/',
  title: "Sermorelin in Merrillville, IN | Peptide Therapy | Apex Wellness",
  description: "Sermorelin peptide therapy in Merrillville, Indiana. How it prompts the body’s own growth hormone release, what research has explored and what to ask first.",
  eyebrow: 'Peptide therapy · Sermorelin',
  h1: "Sermorelin in Merrillville. Working with your body’s own signals.",
  intro: "Sermorelin is a lab-made version of the first part of growth hormone-releasing hormone, the signal the brain uses to tell the pituitary gland to release growth hormone. Instead of giving growth hormone itself, it prompts your body to release its own. It is one of the peptides people across Northwest Indiana ask us about most, so this page covers what it is, how it works, what research has explored and how a plan is built at Apex Wellness.",
  heroImage: 'men',
  cta: bookingCta,
  ctaNote,
  sections: [
    {
      "type": "detail",
      "eyebrow": "What it is",
      "heading": "A signal, not a replacement.",
      "body": "Growth hormone-releasing hormone is made in the hypothalamus, and sermorelin copies the active end of it, the first 29 amino acids. In the research literature you will see it written as GHRH-(1-29). Because it acts as a signal, your pituitary gland decides how much growth hormone to release and when, so the body’s own controls stay part of the picture. That is the main difference between sermorelin and growth hormone given directly, and it is the reason this family of peptides interests researchers."
    },
    {
      "type": "detail",
      "eyebrow": "How it works",
      "heading": "Pulses, the pituitary and IGF-1.",
      "body": "Your pituitary releases growth hormone in bursts rather than a steady stream, mostly overnight during deep sleep. Growth hormone-releasing hormone turns those bursts up and a second signal, somatostatin, turns them down. Once growth hormone is circulating, the liver produces IGF-1, the marker clinicians follow because it holds steadier in the blood, and IGF-1 feeds back to the brain and pituitary to keep release in range. Sermorelin works at the first step of that chain, which is why labs and sleep both come up early in these conversations."
    },
    {
      "type": "options",
      "eyebrow": "Why people ask about it",
      "heading": "What brings people to sermorelin.",
      "items": [
        {
          "title": "Sleep quality",
          "body": "Growth hormone is released mostly during deep sleep, so the two topics travel together."
        },
        {
          "title": "Body composition",
          "body": "Interest in muscle, fat and recovery as the years add up."
        },
        {
          "title": "Energy & recovery",
          "body": "Feeling slower to bounce back from training or long weeks."
        },
        {
          "title": "Working with the body",
          "body": "Many people like that it prompts a gland rather than replacing a hormone."
        }
      ],
      "note": "Sermorelin was once an FDA-approved drug for children with growth problems. It was taken off the market in 2008 for reasons unrelated to safety. Evidence for its use in healthy adults is limited, so results vary and are not promised."
    },
    {
      "type": "detail",
      "eyebrow": "History",
      "heading": "Longer in medicine than you might expect.",
      "body": "Sermorelin was sold in the United States as Geref. FDA approved it in 1990 as a test of pituitary function and in 1997 for children with growth hormone deficiency. The manufacturer stopped selling it in 2008, and FDA later confirmed the withdrawal was not for reasons of safety or effectiveness. That history is part of why clinicians are comfortable talking about the peptide itself, and it is also why the current status matters: the old approval never covered adult wellness use."
    },
    {
      "type": "detail",
      "eyebrow": "The research",
      "heading": "What studies have explored so far.",
      "body": "The most cited adult research comes from two small studies in older men. In 1992, researchers found that short-term treatment raised 24-hour growth hormone output and IGF-1 in older men to levels that no longer differed from men in their twenties. In a six-week study published in 1997, nighttime growth hormone release rose and two of six strength measures improved, with no significant adverse effects reported, while body composition did not change over that short period. Larger and longer trials in adults are the encouraging next step, and our peptide guide article on sermorelin links the studies themselves."
    },
    {
      "type": "steps",
      "eyebrow": "How it works here",
      "heading": "A visit first. Then a plan.",
      "items": [
        {
          "title": "Talk it through",
          "body": "Your goals, your sleep, your training, your medications and your health history."
        },
        {
          "title": "Check the basics",
          "body": "Labs as clinically appropriate, including IGF-1, thyroid and blood sugar, so the plan rests on more than a hunch."
        },
        {
          "title": "Decide together",
          "body": "If sermorelin fits, you get the plan, the cost and how to use it safely. If something else fits better, we say so."
        },
        {
          "title": "Follow up",
          "body": "We recheck labs and how you are doing, then continue, adjust or stop."
        }
      ]
    },
    {
      "type": "detail",
      "eyebrow": "How it is prescribed",
      "heading": "A small injection under the skin, guided by labs.",
      "body": "Sermorelin is given as a small injection under the skin, and we show you exactly how at your visit. Your clinician sets the dose, the timing and the length of the course, and the plan includes a date to review it rather than running open-ended. Because therapies that raise growth hormone can also raise blood sugar, fasting glucose and A1c are reasonable things to know at the start and to recheck along the way. Tell us if you are drug tested in your sport, because that changes the conversation."
    },
    {
      "type": "detail",
      "eyebrow": "Sourcing and quality",
      "heading": "Pharmacy-prepared, not FDA-approved.",
      "body": "Compounded sermorelin is not FDA-approved. If it is prescribed, a state-licensed compounding pharmacy prepares it with a prescription in your name, and that pharmacy keeps sourcing and testing records behind the product. Peptides sold online as “research use only” are not made for people and what is in the vial is often unknown, so Apex prescribes only through licensed pharmacies. Your pharmacy label also carries the storage and dating instructions for your exact preparation, which is the one to follow."
    },
    {
      "type": "detail",
      "eyebrow": "The bigger plan",
      "heading": "Sleep and training do the heavy lifting.",
      "body": "Because growth hormone release follows deep sleep, the sleep basics are part of the mechanism here, not a side note: steady bed and wake times, a cool dark room, and a limit on late alcohol. Strength training and adequate protein are doing much of the work people hope a peptide will do for body composition. Sermorelin fits best as one part of a plan that already includes those, which is how we talk about it with patients who drive in from Crown Point, Schererville, Hobart, Munster and Valparaiso."
    },
    {
      "type": "faq",
      "heading": "Sermorelin questions.",
      "items": [
        {
          "question": "Is sermorelin the same as growth hormone?",
          "answer": "No. It is a signal that prompts your own pituitary gland to release growth hormone, so your body’s normal feedback controls stay involved."
        },
        {
          "question": "What are the side effects?",
          "answer": "The most common are redness or soreness where you inject, flushing and headache. It is not for anyone pregnant or breastfeeding, or with active cancer or a history of it, and some thyroid and pituitary conditions need a closer look first."
        },
        {
          "question": "Is sermorelin FDA-approved today?",
          "answer": "Not as a brand-name product. It is available as a compounded medication, prepared by a licensed pharmacy with a prescription in your name. Compounded drugs are not FDA-approved."
        },
        {
          "question": "How soon would I know whether it is helping?",
          "answer": "There is no reliable human timeline to quote, which is why we set a defined course with a review date, track how you sleep and feel, and recheck labs rather than guessing."
        },
        {
          "question": "Do I have to inject it myself?",
          "answer": "Yes. We walk you through the technique, storage and handling at the visit, and you can call us with questions."
        },
        athleteFaq,
        costFaq
      ]
    },
    finalSection('Wondering if sermorelin fits? Ask at your first visit.'),
    guideLinks([guide.sermorelin, guide.ipamorelin]),
    morePeptides('/peptide-therapy/sermorelin/')
  ]
};

export const gonadorelinPage = {
  slug: '/peptide-therapy/gonadorelin/',
  modified: '2026-12-14',
  navLabel: 'Gonadorelin',
  navParent: '/peptide-therapy/',
  title: "Gonadorelin in Merrillville, IN | Men’s Hormone Care | Apex Wellness",
  description: "Gonadorelin in Merrillville, Indiana. How this peptide supports the body’s own hormone signals in men’s hormone care, and what to ask at your visit.",
  eyebrow: 'Peptide therapy · Gonadorelin',
  h1: "Gonadorelin in Merrillville. Support for your body’s own hormone signals.",
  intro: "Gonadorelin is a lab-made version of gonadotropin-releasing hormone (GnRH), the brain’s signal that tells the pituitary gland to release LH and FSH. Those hormones in turn tell the testes to do their job. In men’s hormone care it is used to keep that natural signaling active. It comes up often in men’s hormone care across Northwest Indiana, so this page covers what it is, how it works, what research has explored and how a plan comes together at Apex Wellness in Merrillville.",
  heroImage: 'men',
  cta: bookingCta,
  ctaNote,
  sections: [
    {
      "type": "detail",
      "eyebrow": "What it is",
      "heading": "A copy of the brain’s own signal.",
      "body": "GnRH is a short peptide made in the hypothalamus, and gonadorelin is a lab-made copy of it. It is not a hormone replacement. It is the upstream message that asks the pituitary gland to keep releasing LH and FSH, which is why it comes up in men’s hormone care when the goal is to keep the body’s own pathway active rather than quiet. The same idea runs through much of peptide therapy: prompt a gland and let the body’s own feedback stay involved."
    },
    {
      "type": "detail",
      "eyebrow": "How it works",
      "heading": "Brain, pituitary, testes: one chain of signals.",
      "body": "The hypothalamus releases GnRH in pulses, not as a steady stream. The pituitary answers each pulse by releasing LH and FSH into the bloodstream. LH prompts the testes to produce their own hormone, and FSH supports sperm production. Some hormone treatments quiet the top of that chain, because the body reads the outside supply as plenty and turns its own signals down. Gonadorelin is used with the aim of keeping the message going. Because the body clears GnRH quickly, timing is part of the plan."
    },
    {
      "type": "options",
      "eyebrow": "Why it comes up",
      "heading": "Where gonadorelin fits in men’s hormone care.",
      "items": [
        {
          "title": "Keeping natural signals going",
          "body": "Some hormone treatments quiet the body’s own LH and FSH. Gonadorelin may help keep them active."
        },
        {
          "title": "Testicular size & function",
          "body": "A common concern for men on hormone treatment."
        },
        {
          "title": "Family planning questions",
          "body": "Fertility needs its own conversation. Tell us early if it matters to you."
        },
        {
          "title": "Working with the pathway",
          "body": "Many men like the idea of supporting a signal the body already uses."
        }
      ],
      "note": "Evidence for this use comes mostly from smaller studies and clinical experience. It does not ensure fertility, and fertility concerns may need a specialist."
    },
    {
      "type": "detail",
      "eyebrow": "History",
      "heading": "Decades of science behind a familiar peptide.",
      "body": "GnRH, also called LH-RH, was isolated, sequenced and synthesized in the early 1970s, work recognized by the 1977 Nobel Prize in Physiology or Medicine awarded to Roger Guillemin and Andrew Schally for discoveries concerning the peptide hormone production of the brain. Medicines followed: Factrel was approved in 1982 as a test of pituitary function and Lutrepulse in 1989, delivered by pump to copy the body’s natural pulses. Both brand-name products have since been discontinued, which is why gonadorelin today is a compounded preparation."
    },
    {
      "type": "detail",
      "eyebrow": "The research",
      "heading": "What studies have explored so far.",
      "body": "The pathway itself is well documented. In men whose brains do not send the GnRH signal at all, delivering it in pulses by pump restores LH, FSH and the body’s own hormone production, which is strong evidence that the signal works when it reaches the pituitary in the right pattern. What has not yet been published is a human study of gonadorelin used alongside men’s hormone treatment, which two recent reviews noted. hCG, which acts further down the chain, has small human studies behind it, and the American Urological Association considers even that evidence insufficient. Our peptide guide article compares the two in detail and links the studies."
    },
    {
      "type": "steps",
      "eyebrow": "How it works here",
      "heading": "A visit first. Then a plan.",
      "items": [
        {
          "title": "Talk it through",
          "body": "Your goals, your symptoms, your medications, your health history and your family plans."
        },
        {
          "title": "Check the basics",
          "body": "Labs as clinically appropriate, including LH and FSH, so the plan rests on more than a hunch."
        },
        {
          "title": "Decide together",
          "body": "If gonadorelin fits, you get the plan, the cost and how to use it safely. If something else fits better, we say so."
        },
        {
          "title": "Follow up",
          "body": "We recheck labs and how you are doing, then continue, adjust or stop."
        }
      ]
    },
    {
      "type": "detail",
      "eyebrow": "How it is prescribed",
      "heading": "Small injections, checked with labs.",
      "body": "Gonadorelin is given as a small injection under the skin, and we show you exactly how at your visit. Your clinician sets the dose, the timing and the length of the course, and because the body clears the peptide quickly, that timing is a real part of the plan rather than an afterthought. Follow-up labs show whether things are moving the way they should, and the plan includes a date to review it rather than running open-ended. Tell us if you are drug tested in your sport, because that changes the conversation."
    },
    {
      "type": "detail",
      "eyebrow": "Sourcing and quality",
      "heading": "Pharmacy-prepared, not FDA-approved.",
      "body": "Compounded gonadorelin is not FDA-approved, and it was never approved for use alongside men’s hormone treatment. If it is prescribed, a state-licensed compounding pharmacy prepares it with a prescription in your name, and that pharmacy keeps sourcing and testing records behind the product. Peptides sold online as “research use only” are not made for people and what is in the vial is often unknown, so Apex prescribes only through licensed pharmacies. Your pharmacy label carries the storage and dating instructions for your exact preparation."
    },
    {
      "type": "detail",
      "eyebrow": "Family planning",
      "heading": "If children are part of the plan, say so early.",
      "body": "This is the conversation to have before anything starts, not after. A semen analysis up front gives you a real baseline, sperm banking is worth asking about, and a urologist who focuses on male fertility is the right partner if you are trying to conceive now. Whether you live in Merrillville or drive in from Crown Point, Schererville, Hobart, Munster or Valparaiso, it is a good question to bring to your first visit: it shapes the whole plan rather than sitting off to the side."
    },
    {
      "type": "faq",
      "heading": "Gonadorelin questions.",
      "items": [
        {
          "question": "Is gonadorelin the same as hCG?",
          "answer": "No. hCG acts on the testes directly. Gonadorelin works one step earlier, on the pituitary gland. Which option, if any, fits you is a visit-level decision."
        },
        {
          "question": "What are the side effects?",
          "answer": "Usually injection-site irritation, headache or flushing. Allergic reactions are rare, and trouble breathing or a racing heartbeat needs urgent care. We go over what to watch for before you start."
        },
        {
          "question": "Is it FDA-approved?",
          "answer": "Gonadorelin is available as a compounded medication, prepared by a licensed pharmacy with a prescription in your name. Compounded drugs are not FDA-approved."
        },
        {
          "question": "Does it protect fertility?",
          "answer": "It is not a fertility treatment and it does not ensure fertility. A human study of gonadorelin used alongside men’s hormone treatment has not been published yet, so if conceiving is the goal, tell us early and expect a referral to be part of the conversation."
        },
        {
          "question": "Do I inject it myself?",
          "answer": "Yes. We walk you through it at your visit so you feel comfortable before you start. We walk through technique, storage and handling at your visit, and you can call us with questions afterward."
        },
        athleteFaq,
        costFaq
      ]
    },
    finalSection('Questions about your hormones? Start with a visit.'),
    guideLinks([guide.gonadorelin]),
    {
      type: 'linkCards',
      eyebrow: 'Related care',
      heading: 'More on men’s hormone health.',
      items: [
        { title: 'Men’s hormone health', body: 'Symptoms, testing and how Apex approaches men’s hormone care.', label: 'Explore men’s hormone health', href: '/mens-hormone-health/' },
        { title: 'Peptide therapy overview', body: 'What peptides are and how a visit works.', label: 'Read the overview', href: '/peptide-therapy/' }
      ]
    }
  ]
};

export const peptidePages = Object.freeze({
  'peptide-therapy': peptideHubPage,
  'peptide-bpc-157': bpc157Page,
  'peptide-tb-500': tb500Page,
  'peptide-wolverine-stack': wolverineStackPage,
  'peptide-sermorelin': sermorelinPage,
  'peptide-gonadorelin': gonadorelinPage
});
