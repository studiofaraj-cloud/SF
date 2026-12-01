/**
 * The company-pages sitemap was retired with company pages (2026-12-01).
 * Google still knows its address from the old sitemap index: 410 Gone tells
 * it to drop the URL for good (an unknown .xml path would otherwise be a 500).
 */
export const dynamic = 'force-static';

export function GET() {
  return new Response('Gone', {
    status: 410,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=86400' },
  });
}
