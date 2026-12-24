import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pages, site } from '../src/content.mjs';

const output = (path) => readFile(new URL(`../public/${path}`, import.meta.url), 'utf8');

const bookOnlineLink = '<a href="https://d2oe0ra32qx05a.cloudfront.net/?practiceKey=k_1_117405" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" data-book-online>Book online<span class="visually-hidden"> (opens a new tab)</span></a>';

test('the location route is discoverable and shows clinic hours, opening status and online booking', async () => {
  const location = await output('merrillville/index.html');
  const home = await output('index.html');
  const sitemap = await output('sitemap.xml');
  assert.match(home, /href="\/merrillville\/"/);
  assert.match(sitemap, /<loc>https:\/\/apexwellnessnwi.com\/merrillville\/<\/loc>/);
  assert.match(location, /8550 Broadway, Suite B/);
  assert.ok(location.includes(`<dt>Availability</dt><dd>Now open. Online booking is open. ${bookOnlineLink}</dd>`));
  assert.ok(location.includes('<dt>Hours</dt><dd>Wednesday, Thursday and Friday: 11 a.m. to 5 p.m.<br>Saturday: 9 a.m. to 1 p.m.<br>Closed Sunday through Tuesday.<br>Closed Thanksgiving Day, November 26.</dd>'));
  assert.match(location, /Walk-in visits have not been announced/);
  assert.match(location, /Visits are in person/);
  assert.match(location, /data-photo-kind="documentary"/);
  assert.doesNotMatch(location, /<iframe|<form[^>]*action="https?:|aggregateRating|Book now|Scheduling is not open/i);
  const mapLink = [...location.matchAll(/href="([^"]+)"/g)].map(m => m[1].replaceAll('&amp;', '&')).find(href => href.startsWith('https://www.google.com/maps/dir/'));
  assert.equal(new URL(mapLink).searchParams.get('destination'), site.address.label);
});

test('each care page links to practical next steps and its own working FAQ anchor', async () => {
  for (const item of site.navigation.filter(item => item.section === 'care')) {
    const html = await output(`${item.href.slice(1)}index.html`);
    for (const href of ['/merrillville/', '/pricing/', '/how-it-works/']) assert.ok(html.includes(`href="${href}"`), `${item.href}: ${href}`);
    assert.match(html, /In-person visits at launch/);
    assert.ok(html.includes('<dt>Hours</dt><dd>Wednesday, Thursday and Friday: 11 a.m. to 5 p.m.<br>Saturday: 9 a.m. to 1 p.m.</dd>'), `${item.href}: clinic hours`);
    assert.ok(html.includes(`<p class="visit-details-note">Now open. Online booking is open. ${bookOnlineLink}<a href="#`), `${item.href}: booking status`);
    const anchor = html.match(/href="#([^"]+)">Jump to common questions/);
    assert.ok(anchor, item.href);
    assert.ok(html.includes(`id="${anchor[1]}"`), `${item.href}: resolved FAQ target`);
    assert.doesNotMatch(html, /<iframe|<form[^>]*action="https?:/i);
  }
  assert.match(pages['weight-management'].sections.find(section => section.type === 'faq').items[1].answer, /Call \(219\) 525-5100 for pricing\..*included or billed separately/);
});

test('nearby-town visitor pages have distinct route help and one truthful clinic location', async () => {
  const townCases = [
    { path: 'visit-from-munster', origin: 'Munster, IN', unique: /Calumet Avenue connects Munster to the US 30 corridor/ },
    { path: 'visit-from-crown-point', origin: 'Crown Point, IN', unique: /Broadway Metro Express service through Crown Point and Merrillville/ },
    { path: 'visit-from-schererville', origin: 'Schererville, IN', unique: /US 41\/US 30 crossroads/ },
    // December 24, 2026 (owner): town pages out to about 15 miles. Each one is pinned to a fact that
    // is true only of that town, read from Google Maps that day.
    { path: 'visit-from-winfield', origin: 'Winfield, IN', unique: /west on 109th Avenue and 101st Avenue to Broadway/ },
    { path: 'visit-from-st-john', origin: 'St. John, IN', unique: /east on 93rd Avenue to Broadway, then north/ },
    { path: 'visit-from-hobart', origin: 'Hobart, IN', unique: /west on 61st Avenue to Broadway, then south past US 30/ },
    { path: 'visit-from-griffith', origin: 'Griffith, IN', unique: /by way of Hendricks Street/ },
    { path: 'visit-from-dyer', origin: 'Dyer, IN', unique: /US 30 east through Schererville to Broadway/ },
    { path: 'visit-from-highland', origin: 'Highland, IN', unique: /Borman Expressway \(I-80\/94\) east and I-65 south into Merrillville/ },
    { path: 'visit-from-gary', origin: 'Gary, IN', unique: /Broadway runs from downtown Gary south through Merrillville/ },
    { path: 'visit-from-lake-station', origin: 'Lake Station, IN', unique: /joins I-65 south to Merrillville and finishes on Broadway/ },
    { path: 'visit-from-cedar-lake', origin: 'Cedar Lake, IN', unique: /north on Cline Avenue before crossing east to Broadway/ },
    { path: 'visit-from-valparaiso', origin: 'Valparaiso, IN', unique: /US 30 west into Merrillville and turns south on Broadway/ },
    { path: 'visit-from-hebron', origin: 'Hebron, IN', unique: /US 231 to I-65 north and comes into Merrillville/ },
    { path: 'visit-from-lowell', origin: 'Lowell, IN', unique: /north on State Road 55 and then Broadway to the clinic/ },
    { path: 'visit-from-portage', origin: 'Portage, IN', unique: /starts on Central Avenue before joining I-65, and its typical range is wider/ },
    { path: 'visit-from-hammond', origin: 'Hammond, IN', unique: /Borman traffic is the main variable/ }
  ];
  const location = await output('merrillville/index.html');
  const sitemap = await output('sitemap.xml');
  const titles = new Set();
  const descriptions = new Set();
  const h1s = new Set();
  assert.equal(townCases.length, (sitemap.match(/\/visit-from-/g) || []).length, 'every town page in the sitemap is covered here');

  for (const { path, origin, unique } of townCases) {
    const html = await output(`${path}/index.html`);
    const slug = `/${path}/`;
    assert.match(location, new RegExp(`href="${slug}"`));
    assert.match(sitemap, new RegExp(`<loc>https://apexwellnessnwi.com${slug}</loc>`));
    assert.match(html, new RegExp(`<link rel="canonical" href="https://apexwellnessnwi.com${slug}"`));
    assert.match(html, /<meta name="robots" content="index, follow/);
    assert.match(html, /8550 Broadway, Suite B/);
    assert.match(html, /Merrillville, IN 46410/);
    assert.match(html, /November 20/);
    assert.match(html, /href="\/merrillville\/"/);
    assert.match(html, unique);
    assert.match(html, /Online booking is open\./);
    // December 24, 2026 (owner): the free on-site parking lot is owner-confirmed and on the Google
    // profile, so town pages may now say so. "Free parking" was barred here in October, before opening.
    assert.doesNotMatch(html, /aggregateRating|Book now|minutes from|Scheduling is not open|not being scheduled/i);
    // No town page may read as prelaunch, claim a local office, or name a medicine or an outcome.
    const townMain = html.match(/<main[\s\S]*?<\/main>/)[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    assert.doesNotMatch(townMain, /coming[- ]soon|before visits begin|before appointments begin|future visit|no townwide drive time|remain to be confirmed/i, `${slug} has no prelaunch wording`);
    // Care is named with the words in the live care page titles; no medicine, price, outcome or peptide wording.
    assert.doesNotMatch(townMain, /semaglutide|tirzepatide|GLP-1|peptide|\$\d|guarantee|\bsafe\b|pounds|doctor|physician|Wajeeh|Atif/i, `${slug} names care without claims`);
    const town = origin.replace(/, IN$/, '');
    const townPattern = town.replace('.', '\\.');
    assert.match(html, new RegExp(`<title>Weight Loss &amp; Hormone Care Near ${townPattern}, IN \\| Apex Wellness</title>`), `${slug} title names the care and the town`);
    assert.match(html, new RegExp(`<h1[^>]*>Weight loss and hormone care near ${townPattern},`), `${slug} h1 names the care and the town`);
    assert.match(townMain, /in-person medical weight loss, hormone care for men and women, and hair-loss care at one clinic in Merrillville/, `${slug} opens with what the clinic offers`);
    assert.match(townMain, new RegExp(`Care you can drive to from ${townPattern}\\.`), `${slug} care heading`);
    assert.match(townMain, /free parking lot/, `${slug} mentions parking`);
    for (const href of ['/weight-management/', '/mens-hormone-health/', '/womens-midlife-care/', '/womens-hormone-replacement-therapy/', '/hair-loss-care/']) assert.ok(html.includes(`href="${href}"`), `${slug}: ${href}`);
    const description = html.match(/<meta name="description" content="([^"]*)"/)[1].replaceAll('&amp;', '&');
    assert.ok(description.length <= 160, `${slug} description is ${description.length} characters`);
    assert.ok(!descriptions.has(description), `${slug} needs a distinct description`);
    descriptions.add(description);
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
    assert.ok(!h1s.has(h1), `${slug} needs a distinct h1`);
    h1s.add(h1);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), `${slug} needs a distinct title`);
    titles.add(title);

    const directionLinks = [...html.matchAll(/href="(https:\/\/www\.google\.com\/maps\/dir\/\?[^\"]+)"/g)]
      .map((match) => new URL(match[1].replaceAll('&amp;', '&')));
    assert.ok(directionLinks.length, `${slug} needs a live directions link`);
    assert.ok(directionLinks.some((url) => url.searchParams.get('origin') === origin), `${slug} needs its town origin`);
    assert.ok(directionLinks.every((url) => url.searchParams.get('destination') === site.address.label), `${slug} must point to Suite B`);
  }
});

test('location pages give real directions, distances and parking, with no prelaunch wording', async () => {
  // December 24, 2026 (owner): distances and usual routes read from Google Maps on December 24;
  // single minutes are the December 11 midday readings. The location page lists every town page.
  const location = await output('merrillville/index.html');
  const main = location.match(/<main[\s\S]*?<\/main>/)[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const phrase of ['half a mile south of US 30', 'free parking lot on site', 'From Crown Point', 'From Schererville', 'From Winfield', 'From St. John', 'From Hobart', 'From Griffith', 'From Dyer', 'From Highland', 'From Gary', 'From Lake Station', 'From Cedar Lake', 'From Munster', 'From Valparaiso', 'From Hebron', 'From Lowell', 'From Portage', 'From Hammond', 'About 5 miles', 'About 7 miles', 'About 9 miles', 'About 8 miles', 'About 15 miles', '93rd Avenue', 'check the live route before you leave']) {
    assert.ok(main.includes(phrase), `location page includes ${phrase}`);
  }
  assert.doesNotMatch(main, /getting Apex Wellness ready|at launch\.|will be shared before appointments begin|coming soon/i);
  for (const [path, phrases] of [
    ['visit-from-crown-point/index.html', ['about 5 miles north', 'about 11 minutes', 'free parking lot']],
    ['visit-from-schererville/index.html', ['about 7 miles', 'about 15 minutes', 'east on US 30 to Broadway', 'free parking lot']]
  ]) {
    const html = await output(path);
    for (const phrase of phrases) assert.ok(html.includes(phrase), `${path} includes ${phrase}`);
    assert.doesNotMatch(html, /coming[- ]soon|before appointments begin|remain to be confirmed|not publishing a single drive time/i, `${path} has no prelaunch wording`);
  }
});
