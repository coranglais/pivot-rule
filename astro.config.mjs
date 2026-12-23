import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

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
  integrations: [sitemap()],
});
