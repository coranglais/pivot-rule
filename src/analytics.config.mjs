// The two addresses Cloudflare Web Analytics needs, written once (D-037).
// The page template, the build hook that extends the Content-Security-Policy
// and the output check all read them from here. It is plain JavaScript because
// astro.config.mjs and scripts/verify-dist.mjs run in Node without a compiler.
//
// Checked 2027-01-01 against
// developers.cloudflare.com/fundamentals/reference/policies-compliances/content-security-policies/
// and developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/.

/** Where the beacon script is served from. Allowed in script-src. */
export const BEACON_ORIGIN = 'https://static.cloudflareinsights.com';

/** The script itself. Cloudflare does not version it, so it cannot be pinned. */
export const BEACON_SRC = `${BEACON_ORIGIN}/beacon.min.js`;

/** Where the beacon posts its measurements, at /cdn-cgi/rum. Allowed in connect-src. */
export const REPORT_ORIGIN = 'https://cloudflareinsights.com';
