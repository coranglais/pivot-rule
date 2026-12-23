// The favicon is the mark chosen in src/site.config.ts, drawn from the same
// geometry as the masthead. A browser tab cannot inherit the page's text color,
// so the icon uses one fixed mid-tone that reads on light and dark tab bars.
import { markSvg } from '../lib/mark';
import { SITE } from '../site.config';

const FAVICON_COLOR = '#a8503f';

export function GET() {
  return new Response(markSvg(SITE.mark, { color: FAVICON_COLOR }), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
}
