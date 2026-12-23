// The favicon is the mark, drawn from the same geometry as the masthead.
import { markSvg } from '../lib/mark';
import { SITE } from '../site.config';

export function GET() {
  return new Response(markSvg({ color: SITE.faviconColor }), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
}
