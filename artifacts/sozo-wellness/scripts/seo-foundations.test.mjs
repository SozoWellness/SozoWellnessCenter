import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const built = route => readFile(path.join(root, 'dist/public', route, 'index.html'), 'utf8');
function graph(html) {
  const scripts = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1, 'one authoritative graph per page');
  return JSON.parse(scripts[0][1])['@graph'];
}

test('local business and website identities are accurate and linked', async () => {
  const html = await built('');
  const nodes = graph(html);
  const business = nodes.find(n => n['@type'] === 'HealthAndBeautyBusiness');
  assert.equal(business.address.addressLocality, 'Wildwood');
  assert.equal(business.telephone, '+1-352-802-2248');
  assert.equal(nodes.find(n => n['@type'] === 'WebSite').publisher['@id'], business['@id']);
  for (const key of ['aggregateRating', 'review', 'openingHoursSpecification', 'geo', 'priceRange']) assert.equal(business[key], undefined);
  assert.match(html, /src="\/images\/community\/kids-beating-cancer-the-villages\.png"/);
  assert.match(html, /href="https:\/\/www\.kidsbeatingcancer\.org\/"/);
  assert.match(html, /href="#community-sponsorship"/);
  assert.match(html, /Miracles &amp; Mardi Gras/);
  assert.match(html, /February 23, 2027/);
  assert.match(html, /src="\/images\/research\/8ightlabs-patent-filing\.jpg"/);
  assert.match(html, /src="\/images\/research\/8ightlabs-us-patent-12817321\.jpg"/);
  assert.match(html, /href="https:\/\/8ightlabs\.com\/"/);
  assert.match(html, /Research &amp; Development is coming soon to SOZO Wellness/);
  assert.match(html, /Holiday Hours/);
  assert.match(html, /Monday, January 4, 2027/);
  assert.match(html, /Wishing you a happy and healthy holiday season/);
});

test('ASEA invitation has the confirmed event details and real RSVP links', async () => {
  const html = await built('events/asea-learning-session');
  assert.match(html, /An ASEA/);
  assert.match(html, /Wednesday, December 2, 2026/);
  assert.match(html, /2026-12-02T17:30-05:00/);
  assert.match(html, /2026-12-02T19:00-05:00/);
  assert.match(html, /5029 Co Rd 159, Wildwood, FL 34785/);
  assert.doesNotMatch(html, /6029/);
  assert.match(html, /href="tel:\+13528022248"/);
  assert.match(html, /query=5029\+County\+Road\+159\+Wildwood\+FL\+34785/);
  assert.match(html, /href="https:\/\/drive\.google\.com\/uc\?export=download&amp;id=1G3ymCY0jNBRfAW-o4XRBpiMxlGF2HDqi"/);
  assert.match(html, /Download flyer \(PNG\)/);
  assert.match(html, /Leisa Bodway/);
  assert.match(html, /Linda &amp; Don Chaney/);
  assert.match(html, /src="\/images\/partners\/asea-redox-two-bottles\.png"/);
  assert.match(html, /src="\/images\/team\/leisa-bodway-fall-2026\.jpg"/);
  assert.match(html, /name="robots" content="noindex, follow"/);
});

test('ASEA partner uses the approved product photo and preserves the referral link', async () => {
  const html = await built('products-and-partners');
  assert.match(html, /src="\/images\/partners\/asea-product-trio-kitchen\.png"/);
  assert.match(html, /href="https:\/\/aseaglobal\.com\/Darcelle"/);
  assert.doesNotMatch(html, /src="\/images\/partners\/asea\.jpg"/);
  assert.match(html, /OlyLife/);
  assert.match(html, /src="\/images\/partners\/olylife-product-lineup\.png"/);
  assert.match(html, /src="\/images\/partners\/olylife-qr-code\.png"/);
  assert.match(html, /href="https:\/\/sozo\.olylifeglobal\.com\/"/);
  assert.match(html, /AO Scan/);
  assert.match(html, /src="\/images\/partners\/ao-scan\.jpg"/);
  assert.match(html, /src="\/images\/partners\/ao-scan-qr-code\.png"/);
  assert.match(html, /href="https:\/\/shop\.solexnation\.com\/Darcelle"/);
  assert.match(html, /LifeWave/);
  assert.match(html, /src="\/images\/partners\/lifewave-x39\.png"/);
  assert.match(html, /href="https:\/\/lifewave\.com\/SozoWellnessCenter\/store\/cart\?prePopulatedCartID=234450"/);
  assert.match(html, /href="https:\/\/lifewave\.com\/SozoWellnessCenter\/enrollment\/packs"/);
  assert.doesNotMatch(html, /centropix|kloud/i);
});

test('therapy pages include readable service headings, service and breadcrumb data', async () => {
  for (const slug of ['hyperbaric-oxygen', 'core-restore', 'ozone-therapy', 'rife', 'assessments']) {
    const html = await built(`services/${slug}`);
    const nodes = graph(html);
    const service = nodes.find(n => n['@type'] === 'Service');
    assert.ok(service?.name);
    assert.ok(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].includes('near The Villages'));
    assert.equal(service.url, `https://sozorootedwellness.com/services/${slug}/`);
    assert.equal(nodes.find(n => n['@type'] === 'BreadcrumbList').itemListElement[0].name, 'Home');
  }
});

test('independent physician and chiropractic pages do not claim SOZO provides their services', async () => {
  for (const route of ['independent-physicians', 'chiropractic-care']) {
    assert.equal(graph(await built(route)).some(n => n['@type'] === 'Service'), false);
  }
});

test('Doc JT profile includes his supplied biography and direct contact links', async () => {
  const html = await built('chiropractic-care');
  const profile = html.match(/<article id="jt-anderson"[\s\S]*?<\/article>/)?.[0];
  assert.ok(profile);
  for (const text of ['Dr. J.T. Anderson, DC', '32 years', 'Parker College of Chiropractic',
    'Colorado Crush', 'Denver Outlaws', 'Outside the Fence', 'No Bones About It!',
    'Motion Is Lotion', 'Live an Oily Life', 'Younger Me, Older Me',
    'USA Pickleball Ambassador', 'Golftastic', 'light-force', 'Independent practitioner']) {
    assert.ok(profile.includes(text), `Missing supplied detail: ${text}`);
  }
  assert.equal((profile.match(/<cite>/g) || []).length, 4);
  for (const href of ['https://www.jtanderson.biz', 'https://www.youtube.com/@PickleFitDoc',
    'https://www.facebook.com/docjtanderson', 'tel:+13527206270']) {
    assert.ok(profile.includes(`href="${href}"`), `Missing contact link: ${href}`);
  }
  assert.doesNotMatch(profile, /30 years in practice|352-802-2248/);
});

test('campaign and review drafts stay out of sitemap and service schema; missing pages remain noindex', async () => {
  const sitemap = await readFile(path.join(root, 'dist/public/sitemap.xml'), 'utf8');
  for (const route of ['resources', 'resources/review', 'enter-to-win', 'giveaway-admin', 'black-friday']) {
    // Resource drafts are intentionally absent from narrow production releases.
    if (route.startsWith('resources') && !existsSync(path.join(root, 'dist/public', route, 'index.html'))) continue;
    const html = await built(route);
    assert.match(html, /name="robots" content="noindex, follow"/);
    assert.equal(graph(html).some(n => n['@type'] === 'Service'), false);
    assert.ok(!sitemap.includes(`.com/${route}/</loc>`));
  }
  const missing = await readFile(path.join(root, 'dist/public/404.html'), 'utf8');
  assert.match(missing, /name="robots" content="noindex, follow"/);
  assert.doesNotMatch(missing, /application\/ld\+json|rel="canonical"/);
});

test('permanent legacy redirects are specific, do not chain, and target real canonical pages', async () => {
  const file = await readFile(path.join(root, 'public/_redirects'), 'utf8');
  const rules = file.split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#')).map(s => s.split(/\s+/));
  const sources = new Set(rules.map(([source]) => source));
  assert.equal(sources.size, rules.length);
  assert.ok(rules.some(([from, to]) => from === '/therapies/hyperbaric-oxygen-therapy/' && to === '/services/hyperbaric-oxygen/'));
  for (const [from, to, code, extra] of rules) {
    assert.equal(code, '301');
    assert.equal(extra, undefined);
    assert.ok(!from.includes('*'), 'do not hide unrelated 404s');
    assert.ok(to.endsWith('/'));
    assert.ok(!sources.has(to), 'no redirect chains');
    const html = await built(to.replace(/^\/|\/$/g, ''));
    assert.ok(html.includes(`rel="canonical" href="https://sozorootedwellness.com${to}"`));
  }
});
