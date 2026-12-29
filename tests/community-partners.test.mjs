import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { communityPartners } from '../src/community-partners.mjs';

const output = (path) => readFile(new URL(`../public/${path}`, import.meta.url), 'utf8');

test('community partners page lists each partner factually and makes no medical or offer claims', async () => {
  // December 24, 2026 (owner): a page for businesses Apex has actually worked with.
  const html = await output('community-partners/index.html');
  const sitemap = await output('sitemap.xml');
  const home = await output('index.html');
  const main = html.match(/<main[\s\S]*?<\/main>/)[0];
  const text = main.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').replace(/\s+/g, ' ');

  assert.match(sitemap, /<loc>https:\/\/apexwellnessnwi.com\/community-partners\/<\/loc>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/apexwellnessnwi.com\/community-partners\/"/);
  assert.match(html, /<meta name="robots" content="index, follow/);
  assert.ok(home.includes('href="/community-partners/"'), 'the footer links the partners page');
  assert.ok(html.includes('<a href="/community-partners/" aria-current="page">'), 'the page marks itself current in navigation');

  assert.ok(communityPartners.length >= 1);
  for (const partner of communityPartners) {
    assert.ok(text.includes(partner.name), `${partner.name} is listed`);
    assert.ok(partner.body.length > 20 && partner.town, `${partner.name} has a town and a factual line`);
    // A link is optional, but never half-filled and never a guess at a bare domain.
    assert.equal(Boolean(partner.href), Boolean(partner.label), `${partner.name} link needs both an address and a label`);
    if (partner.href) assert.ok(main.includes(`href="${partner.href}"`), `${partner.name} link is rendered`);
  }
  assert.doesNotMatch(main, /href="undefined"|href=""/);
  assert.doesNotMatch(text, /A listing here is not a medical endorsement by either business\./);
  assert.match(text, /Care decisions stay between each patient and our nurse practitioner/);
  assert.match(main, /class="partner-profile partner-profile-with-gallery"/);
  assert.match(main, /Photos courtesy of Revolution Fitness/);
  for (const photo of communityPartners[0].gallery) {
    assert.ok(photo.alt && photo.width && photo.height);
    assert.ok(main.includes(photo.file), `Gallery renders ${photo.file}`);
    assert.ok((await readFile(new URL(`../public/assets/images/${photo.file}`, import.meta.url))).length > 1000);
  }
  assert.equal(communityPartners[0].gallery.length, 3);
  assert.match(text, /8550 Broadway, Suite B/);
  // No offers, prices, medicines, outcomes, referral language or excluded names.
  assert.doesNotMatch(text, /\$\d|free |complimentary|discount|B12|semaglutide|tirzepatide|GLP-1|testosterone|peptide|guarantee|\bsafe\b|referral|recommended by|doctor|physician|Wajeeh|Atif|coming soon/i);
});
