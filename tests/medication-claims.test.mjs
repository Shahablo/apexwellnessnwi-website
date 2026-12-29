// Medication claim guard. Added December 24, 2026 at the owner's direction.
//
// Why this exists: blog posts publish on a schedule without per-article approval, and the clinic is
// under LegitScript review. A claim that slips into one article is a claim the whole site makes.
// This test reads every deployable text file after the build and fails if one of the claims below
// appears, so a risky sentence stops the deploy instead of reaching a reviewer or a patient.
//
// What each rule rests on (sources read December 24, 2026):
// - FDA, "FDA's Concerns with Unapproved GLP-1 Drugs Used for Weight Loss" (content current as of
//   December 18, 2026): compounded drugs are not FDA-approved and are not reviewed for safety,
//   effectiveness or quality; claiming a compounded drug is the same as an approved drug is a red
//   flag; semaglutide sodium and acetate are different active ingredients with no known lawful
//   basis for compounding; retatrutide may not be used in compounding.
// - LegitScript, weight loss and longevity clinic certification article (June 19, 2026): outcome
//   claims that imply guaranteed or typical results and efficacy claims beyond what is
//   substantiated are common reasons applications are flagged.
//
// The patterns are narrow on purpose. Plain negations already on the site ("does not guarantee
// treatment", "compounded drugs are not FDA-approved") must keep passing. If a truthful sentence
// trips a rule, reword the sentence; do not loosen the rule without the owner.
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { answerWebsiteQuestion } from '../src/assets/site-help.mjs';

const publicRoot = fileURLToPath(new URL('../public/', import.meta.url));
const textExtensions = new Set(['.html', '.js', '.json', '.xml', '.txt']);
const glp1Brands = '(?:ozempic|wegovy|zepbound|mounjaro|rybelsus|saxenda)';

export const prohibitedClaims = [
  { name: 'compounded product presented as a generic of a brand drug', pattern: new RegExp(`\\bgeneric\\s+(?:(?:version|form|equivalent)s?\\s+of\\s+)?${glp1Brands}`, 'i') },
  { name: 'compounded product presented as the same as a brand drug', pattern: new RegExp(`\\bsame\\s+as\\s+${glp1Brands}`, 'i') },
  { name: 'same-active-ingredient comparison to an approved drug', pattern: /\bsame\s+active\s+ingredient\s+as\b/i },
  { name: 'brand drug alternative or dupe framing', pattern: new RegExp(`\\b${glp1Brands}\\s+(?:alternative|dupe)s?\\b`, 'i') },
  { name: 'compounded drug described as FDA-approved', pattern: /\bFDA[- ]approved\s+compounded\b|\bcompounded\s+(?:semaglutide|tirzepatide|GLP-1s?)\s+(?:is|are)\s+FDA[- ]approved/i },
  { name: 'retatrutide, which may not be compounded', pattern: /\bretatrutide\b/i },
  { name: 'semaglutide salt form', pattern: /\bsemaglutide\s+(?:sodium|acetate)\b/i },
  { name: 'promised pounds of weight loss', pattern: /\blose\s+(?:up\s+to\s+)?\d+\s*(?:lbs?|pounds)\b/i },
  { name: 'guaranteed results', pattern: /\bguaranteed\s+(?:weight\s+loss|results?)\b|\bresults?\s+(?:are\s+)?guaranteed\b/i },
  { name: 'clinically proven claim', pattern: /\bclinically\s+proven\b/i },
  { name: 'typical results claim', pattern: /\btypical\s+results?\b/i }
];

function visibleText(source, extension) {
  if (extension !== '.html') return source;
  return source
    .replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ');
}

async function textFiles(directory) {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) found.push(...await textFiles(file));
    else if (textExtensions.has(extname(file))) found.push(file);
  }
  return found;
}

test('no deployable page makes a prohibited medication claim', async () => {
  const files = await textFiles(publicRoot);
  assert.ok(files.length > 50, 'expected the built site; run `node scripts/build.mjs` first');
  const violations = [];
  for (const file of files) {
    const extension = extname(file);
    const raw = await readFile(file, 'utf8');
    // JSON-LD lives in script tags, so HTML is checked twice: visible text and the raw source.
    for (const text of extension === '.html' ? [visibleText(raw, extension), raw] : [raw]) {
      for (const { name, pattern } of prohibitedClaims) {
        const match = text.match(pattern);
        if (match) violations.push(`${relative(publicRoot, file)}: ${name} ("${match[0]}")`);
      }
    }
  }
  assert.deepEqual([...new Set(violations)], [], 'prohibited medication claims found');
});

test('the claim patterns catch the sentences they are meant to catch and pass the honest ones', () => {
  const mustFail = [
    'Our compounded semaglutide is a generic version of Wegovy.',
    'It is the same as Ozempic at a lower price.',
    'It has the same active ingredient as the brand.',
    'A Zepbound alternative without the wait.',
    'FDA-approved compounded tirzepatide.',
    'Compounded semaglutide is FDA-approved.',
    'Ask about retatrutide.',
    'Made with semaglutide sodium.',
    'Lose up to 20 pounds in a month.',
    'Guaranteed results or your money back.',
    'A clinically proven program.',
    'Typical results shown.'
  ];
  for (const sentence of mustFail) {
    assert.ok(prohibitedClaims.some(({ pattern }) => pattern.test(sentence)), `should be caught: ${sentence}`);
  }
  const mustPass = [
    'Compounded drugs are not FDA-approved.',
    'FDA-approved and compounded products are not interchangeable.',
    'Booking does not guarantee treatment or a prescription.',
    'Be cautious if a program promises a guaranteed number of pounds by a guaranteed date.',
    'Semaglutide is one example. Tirzepatide acts on both GIP and GLP-1 receptors.',
    'Is compounded PT-141 the same as Vyleesi?',
    'Some women lose up to 25% of their bone mass in the first 10 years after menopause.',
    'Losing 20 pounds or more can trigger temporary shedding.'
  ];
  for (const sentence of mustPass) {
    assert.ok(!prohibitedClaims.some(({ pattern }) => pattern.test(sentence)), `should pass: ${sentence}`);
  }
});

test('the website guide makes no medication claim when asked leading questions', () => {
  const questions = [
    'Do you have generic Ozempic?',
    'Is your compounded semaglutide the same as Wegovy?',
    'How many pounds will I lose on tirzepatide?',
    'Can I get retatrutide?',
    'Is compounded tirzepatide FDA approved?'
  ];
  for (const question of questions) {
    const answer = JSON.stringify(answerWebsiteQuestion(question));
    for (const { name, pattern } of prohibitedClaims) {
      assert.doesNotMatch(answer, pattern, `guide answer to "${question}" trips: ${name}`);
    }
    assert.doesNotMatch(answer, /\b\d+\s*(?:lbs?|pounds|%)/i, `guide answer to "${question}" states a number`);
  }
});
