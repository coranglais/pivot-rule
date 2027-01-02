import { CLOUDFLARE_ANALYTICS_TOKEN } from 'astro:env/server';

// Readership analytics are optional and off unless a site token is supplied
// when the site is built (D-037). The token is read only in a publishing
// build: `astro build` with its default mode. The development server, the
// fixtures preview and the review build each run in another mode, so they
// carry no beacon even on a machine where the variable happens to be set.
//
// An empty string means analytics are off. Everything that depends on
// analytics, the beacon in Base.astro and the statement on About, tests this
// one value, so they appear together or not at all.
export const analyticsToken =
  import.meta.env.MODE === 'production' ? (CLOUDFLARE_ANALYTICS_TOKEN ?? '').trim() : '';
