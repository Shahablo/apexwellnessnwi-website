import { clinicPhone } from './clinic-facts.mjs';

// HIPAA Notice of Privacy Practices, added December 22, 2026 at the owner's direction for LegitScript Healthcare
// Certification (Standard 6, Privacy). The website Privacy Policy covers the website; this notice covers patient
// health information. Structure follows 45 CFR 164.520 and the HHS model notice, written in Apex's own words.
// Timeframes say "the time the law allows" on purpose: the HIPAA Privacy final rule published November 19, 2026
// changes the access deadline in 2027. Have privacy counsel review before any substantive change.
// The privacy contact is a title, not a named person. Keep every public-identity exclusion in AGENTS.md.

const noticeEffectiveDate = 'December 22, 2026';
const legalName = 'Apex Wellness PC';
const address = '8550 Broadway, Suite B, Merrillville, IN 46410';

export const privacyPracticesNoticePage = {
  slug: '/notice-of-privacy-practices/',
  navLabel: 'Notice of Privacy Practices',
  title: 'Notice of Privacy Practices (HIPAA) | Apex Wellness',
  description:
    'How Apex Wellness PC in Merrillville, Indiana may use and share patient health information under HIPAA, your rights, and how to reach our Privacy Officer.',
  eyebrow: `Effective ${noticeEffectiveDate}`,
  h1: 'Notice of Privacy Practices',
  intro:
    'This notice describes how medical information about you may be used and disclosed and how you can get access to this information. Please review it carefully.',
  effectiveDate: noticeEffectiveDate,
  sections: [
    {
      type: 'policySection',
      heading: 'Who this notice covers',
      paragraphs: [
        `Apex Wellness is the name used by ${legalName}, the professional corporation that operates the clinic at ${address}. This notice applies to the health information ${legalName} creates or receives about you as a patient, including your visit records, lab results, prescriptions and billing records.`,
        'The separate Privacy Policy on this website covers information collected through the website itself, such as contact forms and site measurement.'
      ]
    },
    {
      type: 'policySection',
      heading: 'Our responsibilities',
      bullets: [
        'We are required by law to keep your health information private and secure.',
        'We must give you this notice of our legal duties and privacy practices and follow the notice currently in effect.',
        'We will let you know promptly if a breach occurs that may have compromised the privacy or security of your information.',
        'We will not use or share your information other than as described here unless you tell us in writing that we can. You may change your mind at any time by telling us in writing.'
      ]
    },
    {
      type: 'policySection',
      heading: 'How we typically use and share your health information',
      bullets: [
        'Treatment. We use your information to care for you and share it with others who are treating you. Example: we send a prescription to a pharmacy, or share lab results with another clinician involved in your care.',
        'Payment. We use and share your information to bill and collect payment for the care you receive. Example: we process your card payment for a visit or a prescription. Apex is cash-pay and does not bill insurance.',
        'Health care operations. We use and share your information to run the practice, improve care and contact you when needed. Example: we review records to check the quality of care, or call you to confirm an appointment.',
        'Service providers. Companies that help us run the practice, such as our electronic health record and payment vendors, may handle your information on our behalf. They are required by contract to protect it.'
      ]
    },
    {
      type: 'policySection',
      heading: 'Other ways we may use or share your information',
      paragraphs: [
        'We are allowed or required to share your information in other ways, usually in ways that contribute to the public good. We have to meet conditions in the law before we can share it for these purposes.'
      ],
      bullets: [
        'Public health and safety, such as reporting certain diseases, reporting adverse reactions to medications, helping with product recalls, and preventing or reducing a serious threat to anyone’s health or safety.',
        'Reporting suspected abuse, neglect or domestic violence when the law requires or allows it.',
        'Complying with state or federal law, including showing the Department of Health and Human Services that we follow federal privacy law.',
        'Health oversight activities, such as audits, inspections and licensing reviews.',
        'Lawsuits and legal actions, in response to a court or administrative order or other valid legal process.',
        'Law enforcement and special government functions, where the law permits.',
        'Workers’ compensation claims.',
        'Coroners, medical examiners and funeral directors, and organ procurement organizations.',
        'Research, when the law’s conditions for research are met.'
      ]
    },
    {
      type: 'policySection',
      heading: 'When we need your written permission',
      paragraphs: [
        'We do not sell your health information. We do not use or share it for marketing unless you give us written permission. Most sharing of psychotherapy notes also requires your written permission. Any other use or disclosure not described in this notice will be made only with your written permission, which you may revoke in writing at any time.',
        'If we receive records about substance use disorder treatment from a program covered by federal confidentiality rules (42 CFR Part 2), those records have added protection. They will not be used or disclosed in a civil, criminal, administrative or legislative proceeding against you unless you consent in writing or a court orders it after notice and a chance to be heard.'
      ]
    },
    {
      type: 'policySection',
      heading: 'Your choices',
      paragraphs: [
        'You can tell us your preferences about sharing information with family, close friends or others involved in your care or payment for your care. If you are not able to tell us your preference, for example if you are unconscious, we may share your information if we believe it is in your best interest.'
      ]
    },
    {
      type: 'policySection',
      heading: 'Your rights',
      bullets: [
        'Get a copy of your record. You can ask to see or get an electronic or paper copy of your health record. We will provide a copy or a summary within the time the law allows and may charge a reasonable, cost-based fee.',
        'Ask us to correct your record. You can ask us to correct health information you think is incorrect or incomplete. We may say no, and we will tell you why in writing within the time the law allows.',
        'Request confidential communications. You can ask us to contact you in a specific way, for example on a certain phone number, or to send mail to a different address. We will say yes to all reasonable requests.',
        'Ask us to limit what we use or share. You can ask us not to use or share certain information for treatment, payment or operations. We are not required to agree and may say no if it would affect your care. If you pay for a service in full out of pocket, you can ask us not to share that information with a health insurer for payment or operations, and we will say yes unless a law requires us to share it.',
        'Get a list of those with whom we have shared information. You can ask for an accounting of the times we shared your health information for six years before the date you ask, who we shared it with and why. It will not include disclosures for treatment, payment, health care operations or those you asked us to make.',
        'Get a copy of this notice. You can ask for a paper copy at any time, even if you agreed to receive it electronically.',
        'Choose someone to act for you. If you have given someone medical power of attorney or if someone is your legal guardian, that person can exercise your rights. We will confirm the person has this authority before we act.',
        'File a complaint if you feel your rights are violated. See the next section.'
      ]
    },
    {
      type: 'policySection',
      heading: 'Questions and complaints',
      paragraphs: [
        `To ask a question, use any of the rights above or file a complaint with us, contact the Privacy Officer, ${legalName}, ${address}. Phone ${clinicPhone.display}. Email hello@apexwellnessnwi.com. Please do not put medical details in email.`,
        'You can also file a complaint with the U.S. Department of Health and Human Services Office for Civil Rights by mail at 200 Independence Avenue SW, Washington, DC 20201, by phone at 1-877-696-6775, or online at www.hhs.gov/ocr/privacy/hipaa/complaints/.',
        'We will not retaliate against you for filing a complaint.'
      ]
    },
    {
      type: 'policySection',
      heading: 'Changes to this notice',
      paragraphs: [
        'We can change the terms of this notice, and the changes will apply to all information we have about you. The new notice will be available on request, in our office and on this website. The effective date at the top identifies this version.'
      ]
    }
  ]
};
