// Checks the built site in dist/ after `astro build`. It is the last step of
// `npm run build`, so Railway runs it too and a failure stops a deployment.
//
// It checks what the analyzer cannot see:
//   1. No provisional text is published, unless --allow-provisional is given.
//   2. No development-only page (/og-card/, /review/, /desk/) was written.
//   3. Writing pages and the feed exist exactly when an article is published.
//   4. Every sitemap entry and every internal link points at a file that exists.
//   5. No page carries inline script or style, which the Content-Security-Policy
//      in public/_headers would block.
//   6. Analytics are all there or not there at all (D-037): the only script from
//      another site is the Cloudflare beacon, it is on every page once or on
//      none, the policy in dist/_headers allows Cloudflare's two origins
//      exactly when it is present, About says so exactly when it is present,
//      and a review build never carries it.
//
// Usage: node scripts/verify-dist.mjs [--allow-provisional]

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { BEACON_ORIGIN, BEACON_SRC, REPORT_ORIGIN } from '../src/analytics.config.mjs';

const DIST = 'dist';
const allowProvisional = process.argv.includes('--allow-provisional');
const failures = [];
const notes = [];

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('verify-dist: dist/index.html is missing. Run `astro build` first.');
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

/** Path inside dist, with forward slashes. */
const web = (file) => relative(DIST, file).split(sep).join('/');

/** Does a site path such as /about/ or /theme.js exist in dist? */
function resolves(path) {
  const clean = decodeURI(path.split('#')[0].split('?')[0]);
  const target = clean.endsWith('/') ? `${clean}index.html` : clean;
  return existsSync(join(DIST, target));
}

const files = walk(DIST);
const pages = files.filter((file) => file.endsWith('.html'));

// 1. Provisional text.
const provisional = pages.filter((file) => /\sdata-provisional[\s>=]/.test(readFileSync(file, 'utf8')));
if (provisional.length > 0) {
  const list = provisional.map((file) => `    ${web(file)}`).join('\n');
  if (allowProvisional) {
    notes.push(`${provisional.length} page(s) still carry provisional text. A publishing build will refuse them.`);
  } else {
    failures.push(`Provisional text would be published:\n${list}`);
  }
}

// 2. Development-only pages.
for (const file of files) {
  if (/^(og-card|review|desk)(\/|$)/.test(web(file))) {
    failures.push(`Development-only page in the build: ${web(file)}`);
  }
}

// 3. Writing exists exactly when an article is published.
const articles = existsSync('src/content/writing')
  ? readdirSync('src/content/writing').filter((name) => name.endsWith('.md'))
  : [];
const hasWritingIndex = existsSync(join(DIST, 'writing', 'index.html'));
const hasFeed = existsSync(join(DIST, 'rss.xml'));
if (articles.length === 0) {
  if (existsSync(join(DIST, 'writing'))) failures.push('dist/writing exists, but no article is published.');
  if (hasFeed) failures.push('dist/rss.xml exists, but no article is published.');
} else {
  if (!hasWritingIndex) failures.push('Articles are published, but dist/writing/index.html is missing.');
  if (!hasFeed) failures.push('Articles are published, but dist/rss.xml is missing.');
  for (const name of articles) {
    const slug = name.replace(/\.md$/, '');
    if (!existsSync(join(DIST, 'writing', slug, 'index.html'))) {
      failures.push(`Article ${name} has no page at dist/writing/${slug}/.`);
    }
  }
  const built = readdirSync(join(DIST, 'writing'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  for (const slug of built) {
    if (!articles.includes(`${slug}.md`)) {
      failures.push(`dist/writing/${slug}/ has no source in src/content/writing/.`);
    }
  }
}

// 4. Sitemap entries and internal links.
const sitemaps = files.filter((file) => /sitemap-\d+\.xml$/.test(file));
if (sitemaps.length === 0) failures.push('No sitemap was written.');
for (const file of sitemaps) {
  for (const [, loc] of readFileSync(file, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (!resolves(new URL(loc).pathname)) failures.push(`Sitemap lists ${loc}, which was not built.`);
  }
}
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  for (const [, , path] of html.matchAll(/\s(href|src)="(\/[^"]*)"/g)) {
    if (!resolves(path)) failures.push(`${web(file)} links to ${path}, which was not built.`);
  }
}

// 4b. The social sharing image named in every page exists.
for (const file of pages) {
  const [, image] = readFileSync(file, 'utf8').match(/property="og:image" content="([^"]+)"/) ?? [];
  if (!image) failures.push(`${web(file)} names no social sharing image.`);
  else if (!resolves(new URL(image).pathname)) failures.push(`${web(file)} names ${image}, which was not built.`);
}

// 5. Inline script and style.
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  if (/<script(?![^>]*\ssrc=)[^>]*>/.test(html)) failures.push(`${web(file)} has an inline <script>.`);
  if (/<style[\s>]/.test(html)) failures.push(`${web(file)} has an inline <style>.`);
  if (/\sstyle="/.test(html)) failures.push(`${web(file)} has an inline style attribute.`);
}

// 6. Analytics.
const beaconCounts = new Map();
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  let beacons = 0;
  for (const [tag, src] of html.matchAll(/<script\b[^>]*\ssrc="([^"]*)"[^>]*>/g)) {
    if (src.startsWith('/') && !src.startsWith('//')) continue;
    if (src !== BEACON_SRC) {
      failures.push(`${web(file)} loads a script from another site: ${src}`);
    } else if (!/\sdata-cf-beacon="\{&quot;token&quot;:&quot;[^"&\s]+&quot;\}"/.test(tag)) {
      failures.push(`${web(file)} has an analytics beacon without a usable token.`);
    } else {
      beacons += 1;
    }
  }
  // Any other mention of the beacon's address means it got into the page some
  // way this check does not understand.
  if (html.split(BEACON_ORIGIN).length - 1 !== beacons) {
    failures.push(`${web(file)} mentions ${BEACON_ORIGIN} outside a well-formed beacon tag.`);
  }
  if (beacons > 1) failures.push(`${web(file)} has ${beacons} analytics beacons; one is the limit.`);
  beaconCounts.set(file, beacons);
}
const withBeacon = pages.filter((file) => beaconCounts.get(file) > 0);
const hasAnalytics = withBeacon.length > 0;
if (hasAnalytics && withBeacon.length !== pages.length) {
  const missing = pages.filter((file) => !withBeacon.includes(file)).map((file) => `    ${web(file)}`);
  failures.push(`The analytics beacon is on some pages and not on others. Without it:\n${missing.join('\n')}`);
}
if (hasAnalytics && allowProvisional) {
  failures.push('A review build carries the analytics beacon. Only a publishing build may.');
}

// The policy that will be served. Without analytics it is public/_headers,
// byte for byte. With analytics it is that file with the two origins added,
// and nothing else.
const servedHeaders = existsSync(join(DIST, '_headers')) ? readFileSync(join(DIST, '_headers'), 'utf8') : '';
const committedHeaders = readFileSync('public/_headers', 'utf8');
if (/cloudflare/i.test(committedHeaders)) {
  failures.push('public/_headers names Cloudflare. The analytics origins are added by the build, only when needed.');
}
const expectedHeaders = hasAnalytics
  ? committedHeaders
      .replace("script-src 'self';", `script-src 'self' ${BEACON_ORIGIN};`)
      .replace('connect-src https://formspree.io;', `connect-src https://formspree.io ${REPORT_ORIGIN};`)
  : committedHeaders;
if (hasAnalytics && expectedHeaders.split('cloudflareinsights.com').length - 1 !== 2) {
  failures.push('public/_headers has changed shape, so the analytics origins cannot be checked. Update this check with it.');
} else if (servedHeaders !== expectedHeaders) {
  failures.push(
    hasAnalytics
      ? 'Pages carry the analytics beacon, but dist/_headers is not public/_headers plus exactly the two analytics origins.'
      : 'No page carries the analytics beacon, but dist/_headers differs from public/_headers.',
  );
}

// The statement on About appears exactly when the beacon does.
const aboutFile = join(DIST, 'about', 'index.html');
const aboutSaysSo = existsSync(aboutFile) && readFileSync(aboutFile, 'utf8').includes('Cloudflare Web Analytics');
if (hasAnalytics && !aboutSaysSo) failures.push('Pages carry the analytics beacon, but About does not say so.');
if (!hasAnalytics && aboutSaysSo) failures.push('About says the site uses analytics, but no page carries the beacon.');

// Said on every run, so a deployment's build log shows which it was. The token
// is never printed.
const analyticsSummary = hasAnalytics ? 'analytics beacon on every page' : 'no analytics';

for (const note of notes) console.warn(`verify-dist: note: ${note}`);

if (failures.length > 0) {
  console.error(`verify-dist: ${failures.length} problem(s):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`verify-dist: ${pages.length} pages checked, ${analyticsSummary}, no problems.`);
