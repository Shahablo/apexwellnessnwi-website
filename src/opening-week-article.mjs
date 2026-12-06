import { nowOpenNote, clinicPhone } from './clinic-facts.mjs';

export const openingWeekArticle = Object.freeze({
  slug: '/blog/apex-wellness-opens-friday-first-visit/',
  featureInRelated: false,
  status: 'published',
  editorialType: 'nonmedical',
  title: 'Apex Wellness Is Now Open in Merrillville: Your First Visit',
  description: 'Apex Wellness opened November 20 at 8550 Broadway, Suite B in Merrillville. Here is what a first visit looks like, what to bring and how the $49 opening offer works.',
  eyebrow: 'Opening week',
  readTime: '2 minute read',
  h1: 'We open Friday. Here is what your first visit looks like.',
  intro: 'The paint is dry, the chairs are in and the doors open Friday, November 20. If you have been meaning to do something about your weight, your energy, your hormones or your hair, this is a good week to stop meaning to.\n\nHere is the short version of what to expect.',
  excerpt: 'Doors open Friday, November 20. What a first visit looks like, what to bring and how the $49 opening offer works.',
  published: '2026-11-17',
  modified: '2026-11-23',
  updateNote: nowOpenNote,
  richText: true,
  category: 'About Apex',
  author: 'Apex Wellness Editorial Team',
  heroImage: null,
  relatedService: { label: 'Book your first visit', href: '/founding-patients/' },
  sections: [
    {
      heading: 'When and where',
      paragraphs: [
        'Apex Wellness is at 8550 Broadway, Suite B, Merrillville, IN 46410. Hours are Wednesday, Thursday and Friday from 11 a.m. to 5 p.m., and Saturday from 9 a.m. to 1 p.m. Visits are in person.',
        'Opening day is Friday, November 20. We are closed on Thanksgiving, November 26, and back the next morning.'
      ]
    },
    {
      heading: 'What happens at a first visit',
      paragraphs: [
        'Plan on about 45 minutes. We talk through your history, what is bothering you and what you want to be different. Labs are drawn when they are clinically appropriate. You leave knowing what the next step is and what it costs.',
        'We focus on four things: weight and metabolic care, men’s hormone health, women’s midlife care and hair loss. Pick the one that brought you here. If two of them overlap for you, say so. They often do.'
      ]
    },
    {
      heading: 'What to bring',
      paragraphs: [
        'A photo ID, a list of your current medications and supplements, and any lab results from the past year if you have them. That is it. If you do not have recent labs, come anyway.'
      ]
    },
    {
      heading: 'The $49 opening offer',
      paragraphs: [
        'For the first 50 appointments, $49 covers labs and your first visit. Apex is cash-pay, so there is no insurance paperwork and you know the price before you walk in.',
        'The $49 covers your first visit and the labs. Labs as clinically appropriate. One per person. First 50 appointments scheduled. Additional testing or treatment is separate. Appointments subject to availability.'
      ]
    },
    {
      heading: 'How to book',
      paragraphs: [
        `[Book online](https://apexwellnessnwi.com/founding-patients/) in about a minute, or call ${clinicPhone.display}. If you would like to know who you will be meeting first, [meet the team](https://apexwellnessnwi.com/about/).`,
        'See you Friday.'
      ]
    }
  ],
  sources: [
    { label: 'Apex Wellness: Book online', href: 'https://apexwellnessnwi.com/founding-patients/' },
    { label: 'Apex Wellness: Location and hours', href: 'https://apexwellnessnwi.com/merrillville/' },
    { label: 'Apex Wellness: Meet the team', href: 'https://apexwellnessnwi.com/about/' }
  ],
  disclaimerHeading: 'About this article',
  disclaimer: 'This article describes how visits at Apex Wellness work. It is not medical advice.',
  editorialNote: 'Prepared by the Apex Wellness Editorial Team from the clinic’s confirmed hours, location and opening offer. No individual clinician review is claimed.',
  ctaBody: 'Book your first visit.'
});
