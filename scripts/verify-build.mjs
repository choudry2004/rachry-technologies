import assert from 'node:assert/strict';
import fs from 'node:fs';

import { company } from '../src/data/company.js';
import { pages, SITE_URL } from '../src/data/seo.js';
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert.equal(urls.length, pages.length);
assert.equal(new Set(urls).size, pages.length);
assert.deepEqual([...urls].sort(), pages.map((page) => SITE_URL + page.path).sort());
const titles = new Set();
const descriptions = new Set();
assert.ok(fs.existsSync('dist/favicon.svg'), 'Missing site favicon');
const favicon = fs.readFileSync('dist/favicon.svg', 'utf8');
assert.ok(favicon.includes('data:image/png;base64,'), 'Favicon must embed the approved brand mark');
for (const url of urls) {
  const path = new URL(url).pathname;
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
  const html = fs.readFileSync(file, 'utf8');
  assert.ok(html.includes(`rel="canonical" href="${url}"`), file);
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert.ok(title);
  assert.ok(!titles.has(title));
  titles.add(title);
  const desc = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(desc);
  assert.ok(!descriptions.has(desc));
  descriptions.add(desc);
  assert.equal((html.match(/<title>/g) || []).length, 1);
  assert.ok(html.includes('name="robots" content="index, follow"'));
  const schema = JSON.parse(html.match(/id="page-schema">([^<]+)<\/script>/)?.[1]);
  assert.equal(schema['@context'], 'https://schema.org');
  const organization = schema['@graph'].find((node) => node['@type'] === 'Organization');
  assert.equal(organization.legalName, company.legalName);
  assert.equal(organization.logo, `${SITE_URL}/favicon.svg`);
  assert.equal(organization.identifier.value, company.cin);
  assert.deepEqual(organization.address, company.postalAddress);
  assert.deepEqual(organization.sameAs, company.socialProfiles);
  assert.ok(html.includes(company.registeredOffice), `Address must be visible: ${path}`);
  const webpage = schema['@graph'].find((node) => node['@id'] === `${url}#webpage`);
  assert.equal(webpage.url, url);
  assert.equal(webpage.isPartOf['@id'], `${SITE_URL}/#website`);
  assert.equal(
    webpage['@type'],
    path === '/about' ? 'AboutPage' : path === '/contact' ? 'ContactPage' : 'WebPage',
  );
  const graphIds = new Set(schema['@graph'].map((node) => node['@id']).filter(Boolean));
  if (webpage.breadcrumb)
    assert.ok(graphIds.has(webpage.breadcrumb['@id']), `Missing breadcrumb target: ${path}`);
  assert.ok(html.includes('twitter:card'));
  assert.ok(html.includes(`property="og:url" content="${url}"`), file);
  const image = SITE_URL + '/social-preview.png';
  assert.ok(html.includes(`property="og:image" content="${image}"`), file);
  assert.ok(html.includes(`name="twitter:image" content="${image}"`), file);
  assert.equal(organization.url, SITE_URL + '/');
  const website = schema['@graph'].find((node) => node['@type'] === 'WebSite');
  assert.equal(website.url, SITE_URL + '/');
}
assert.ok(!sitemap.includes('/404'));
assert.ok(fs.readFileSync('dist/robots.txt', 'utf8').includes(`${SITE_URL}/sitemap.xml`));
console.log(
  'PASS: 11 unique route heads, canonicals, JSON-LD, sharing metadata, sitemap and robots.',
);

// Inspect crawler-visible content, internal links and assets without executing JavaScript.
for (const url of urls) {
  const path = new URL(url).pathname;
  const html = fs.readFileSync(path === '/' ? 'dist/index.html' : `dist${path}.html`, 'utf8');
  const body = html.split('<div id="root">')[1];
  assert.ok(body && body.length > 2000, `Missing prerendered body: ${path}`);
  assert.equal((body.match(/<h1[ >]/g) || []).length, 1, `Expected one H1: ${path}`);
  assert.ok(!body.includes('Loading page?'), `Unresolved Suspense: ${path}`);
  for (const match of html.matchAll(/(?:href|src)="([^"<>]+)"/g)) {
    const value = match[1].replaceAll('&amp;', '&');
    if (value.startsWith('#') && value.length > 1)
      assert.ok(html.includes(`id="${value.slice(1)}"`), `Broken anchor ${path} ${value}`);
    if (!value.startsWith('/') || value.startsWith('//')) continue;
    const [target, hash] = value.split('#');
    const targetFile =
      target === '/'
        ? 'dist/index.html'
        : urls.includes(SITE_URL + target)
          ? `dist${target}.html`
          : 'dist' + target;
    assert.ok(fs.existsSync(targetFile), `Missing target: ${path} ${value}`);
    if (hash && targetFile.endsWith('.html'))
      assert.ok(
        fs.readFileSync(targetFile, 'utf8').includes(`id="${hash}"`),
        `Broken cross-page anchor: ${value}`,
      );
  }
}
const errorHtml = fs.readFileSync('dist/404.html', 'utf8');
assert.ok(errorHtml.includes('noindex, follow'));
assert.ok(errorHtml.includes('PAGE NOT FOUND'));
const hosting = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
assert.ok(!hosting.rewrites, 'Catch-all SPA rewrite would hide real 404 responses');
assert.equal(hosting.cleanUrls, true);
assert.equal(hosting.trailingSlash, false);
console.log(
  'PASS: prerendered content, single H1, internal anchors, all linked local assets, noindex 404 and static hosting configuration.',
);

// Owner-confirmed business positioning must be visible in crawler-readable copy.
const home = fs.readFileSync('dist/index.html', 'utf8');
const about = fs.readFileSync('dist/about.html', 'utf8');
assert.ok(home.includes('Our Own Products'));
assert.ok(home.includes('aptitude learning platform'));
assert.ok(home.includes('in development'));
assert.ok(about.includes('Product names and launch details are not yet final.'));
assert.doesNotMatch(home, /<video\b/i);

assert.ok(home.includes('aria-controls="mobile-navigation"'));
assert.ok(/<dialog\b(?=[^>]*id="mobile-navigation")(?![^>]*\bopen\b)[^>]*>/.test(home));
console.log(
  'PASS: product-development messaging, video-free homepage and collapsed navigation semantics.',
);

for (const file of fs.readdirSync('dist/assets'))
  assert.ok(!/\.(mp4|webm)$/i.test(file), 'Unexpected bundled video: ' + file);
console.log('PASS: no video assets bundled.');
