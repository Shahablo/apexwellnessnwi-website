import { clinicPhone } from './clinic-facts.mjs';
// Community partners page (owner direction December 24, 2026).
//
// Rules for this list:
// - Only businesses Apex has actually worked with, named with their permission.
// - Each line states what happened or is scheduled, nothing more. No "recommended by", no
//   medical endorsement in either direction, no offers, prices, medicines or outcomes.
// - A link is added only when the address is confirmed by the partner or the owner. Leave
//   href off rather than guess one.
// To add a partner, add one entry to communityPartners. The page and its tests pick it up.
// Website addresses supplied by the owner on December 24, 2026 and read the same day to confirm
// each one is the right business. Names are spelled the way each business spells its own.
export const communityPartners = Object.freeze([
  {
    name: 'PursuitPT',
    town: 'Crown Point',
    body: 'A physical therapy practice with offices in Crown Point, St. John, Munster and Valparaiso. Dr. Nicole Gray, PT, DPT, joined our December 19 open house to answer pain and injury questions.',
    href: 'https://pursuitptin.com/',
    label: 'Visit PursuitPT'
  },
  {
    name: 'Revolution Fitness',
    town: 'Crown Point',
    body: 'Led by owner and head coach Steph Maderas, Revolution Fitness offers small-group and semi-private personal training in Crown Point. What stood out to us at our December 19 open house was how much time Steph took to explain each person’s InBody results, answer questions and help them understand their next steps. She brings that same thoughtful, education-first approach to coaching: meeting you where you are, helping you build confidence, and challenging you to become the strongest version of yourself.',
    href: 'https://revolutionfitness219.com/',
    label: 'Visit Revolution Fitness'
  },
  {
    name: 'Sisterhood Social Co.',
    town: 'Northwest Indiana',
    body: 'A women-led wellness nonprofit for Northwest Indiana and Chicagoland. Apex is a sponsor of Reset Fest on January 10, 2027.',
    href: 'https://sisterhoodsocial.co/',
    label: 'Visit Sisterhood Social Co.'
  }
]);

export const communityPartnersPage = Object.freeze({
  slug: '/community-partners/', navLabel: 'Community Partners', modified: '2026-12-29',
  title: 'Community Partners in Northwest Indiana | Apex Wellness',
  description: 'The local gyms, studios, clinics and community groups Apex Wellness in Merrillville works with, and how a Northwest Indiana business can partner with us.',
  eyebrow: 'Community partners',
  h1: 'Good neighbors make a better clinic.',
  intro: 'Apex Wellness is a locally owned clinic in Merrillville, and we like working with the businesses around us. These are the neighbors we have teamed up with so far.',
  heroImage: 'behindWindow',
  cta: { label: 'Partner with us', href: 'mailto:hello@apexwellnessnwi.com?subject=Community%20partnership' },
  secondaryCta: { label: 'See our location', href: '/merrillville/' },
  ctaNote: 'Photo: setting up our Merrillville space, October 2026.',
  sections: [
    { type: 'linkCards', eyebrow: 'Who we work with', heading: 'Neighbors we have teamed up with.',
      items: communityPartners.map((partner) => ({ title: partner.name, body: `${partner.town}. ${partner.body}`, href: partner.href, label: partner.label })),
      note: 'A listing here is not a medical endorsement by either business.' },
    { type: 'detail', eyebrow: 'How it works', heading: 'What a partnership looks like.', body: 'We keep it simple. We co-host workshops and open houses, show up at each other’s events and share what our neighbors are doing. Care decisions stay between each patient and our nurse practitioner, and nothing on this page is a medical recommendation from a partner or to one.' },
    { type: 'linkCards', eyebrow: 'Work with us', heading: 'Bring Apex to your business.', items: [
      { title: 'Gyms, studios, shops and salons', body: 'If your members or clients ask you about energy, weight, hormones or hair, we should meet. Tell us about your business and we will come by.', href: 'mailto:hello@apexwellnessnwi.com?subject=Community%20partnership', label: 'Email hello@apexwellnessnwi.com' },
      { title: 'Events and workshops', body: 'Hosting something for your community? We can bring a short talk, a table or a few of our team.', href: clinicPhone.href, label: `Call ${clinicPhone.display}` },
      { title: 'Come see the clinic', body: 'We are at 8550 Broadway, Suite B, in Merrillville. Stop in during clinic hours and say hello.', href: '/merrillville/', label: 'See our location' }
    ] },
    { type: 'faq', heading: 'Partnership questions', items: [
      { question: 'How does a business get listed here?', answer: `Email hello@apexwellnessnwi.com or call ${clinicPhone.display}. We list businesses we have actually worked with, and only with their permission.` },
      { question: 'Is a listing a medical recommendation?', answer: 'No. A listing means we have worked together in the community. It is not a medical endorsement by Apex of a partner, or by a partner of Apex.' },
      { question: 'Where is Apex Wellness?', answer: 'One clinic, at 8550 Broadway, Suite B, Merrillville, IN 46410. Every visit is in person.' }
    ] }
  ]
});
