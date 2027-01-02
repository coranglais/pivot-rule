import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { BEACON_ORIGIN, BEACON_SRC, REPORT_ORIGIN } from './src/analytics.config.mjs';

// The Content-Security-Policy in public/_headers allows nothing from Cloudflare.
// When a build carries the analytics beacon, and only then, this adds the two
// origins the beacon needs to the copy of the policy in dist/ (D-037). It
// decides by looking at the pages that were written, not at the environment,
// so the policy cannot disagree with what is actually in them.
function analyticsPolicy() {
  return {
    name: 'analytics-policy',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const dist = fileURLToPath(dir);
        const hasBeacon = readdirSync(dist, { recursive: true })
          .filter((name) => String(name).endsWith('.html'))
          .some((name) => readFileSync(join(dist, String(name)), 'utf8').includes(BEACON_SRC));
        if (!hasBeacon) return;

        const file = join(dist, '_headers');
        const before = readFileSync(file, 'utf8');
        const after = before
          .replace("script-src 'self';", `script-src 'self' ${BEACON_ORIGIN};`)
          .replace('connect-src https://formspree.io;', `connect-src https://formspree.io ${REPORT_ORIGIN};`);
        // Fail the build if public/_headers has changed shape. A beacon that the
        // policy blocks would otherwise be published without anyone noticing.
        if (!after.includes(`script-src 'self' ${BEACON_ORIGIN};`) || !after.includes(` ${REPORT_ORIGIN};`)) {
          throw new Error(
            'analytics-policy: could not add the analytics origins to dist/_headers. ' +
              'The script-src or connect-src directive in public/_headers is not as expected.',
          );
        }
        writeFileSync(file, after);
      },
    },
  };
}

export default defineConfig({
  // The one place the public address is written. Canonical links, the sitemap,
  // the feed and robots.txt all read it from here.
  site: 'https://pivotrule.com',
  trailingSlash: 'always',
  build: {
    // public/_headers sets a Content-Security-Policy with style-src 'self',
    // which blocks inline <style>. Keep every stylesheet a separate file.
    inlineStylesheets: 'never',
  },
  markdown: {
    // The built-in highlighter colors code with inline style attributes, which
    // the same policy blocks. Code blocks are set plainly, as in a book.
    syntaxHighlight: false,
  },
  env: {
    schema: {
      // Optional. The site token from Cloudflare Web Analytics. Without it the
      // site is built with no analytics at all. See src/lib/analytics.ts.
      CLOUDFLARE_ANALYTICS_TOKEN: envField.string({
        context: 'server',
        access: 'public',
        optional: true,
      }),
    },
  },
  integrations: [sitemap(), analyticsPolicy()],
});
