import { getProjectsAction } from '@/lib/actions';
import { areaPath, areaSlugs, areasLastModified } from '@/lib/web-areas';
import { getPublishedBlogs } from '@/lib/blog-list';
import { locales, type Locale } from '@/i18n/config';
import {
  renderLocalizedUrl,
  renderDefaultLocaleUrl,
  wrapUrlset,
  SITEMAP_HEADERS,
  maxLastmod,
} from '@/lib/sitemap-helpers';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * STATIC + SERVICE PAGES sitemap.
 *
 * For non-index static pages (home, /chi-siamo, /contatti, etc.) the lastmod
 * is a hardcoded date reflecting the last real content change. Bump it when
 * you meaningfully edit the page copy. For index pages that surface dynamic
 * lists (/blog, /projects) we compute lastmod from the
 * latest item, so the index page is treated as "changed" when new content
 * is added.
 *
 * Why hardcoded for static pages: emitting `new Date()` on every request
 * teaches Google that our <lastmod> is unreliable — eventually it stops
 * trusting the sitemap as a freshness signal, which is the opposite of what
 * we want.
 */

// ── Hardcoded lastmod for pages without dynamic content ──────────────────────
// Update these when the page copy is meaningfully changed.
// 2026-09-28: the redesigned pages (home, chi siamo, contatti, servizi, blog) went live.
const STATIC_PAGE_LASTMOD = '2026-09-28';
// 2026-11-30: service names in the menu, footer and home services section
// changed ("Web design e UI/UX", "Consulenza informatica"), with new copy on
// the design and consulting pages and a guide link on /siti-web/imprese-edili.
const SERVICES_LASTMOD = '2026-11-30';
const PADOVA_SERVICES_LASTMOD = '2026-12-19T13:14:00.000Z';
const ANSWERS_LASTMOD = '2026-12-21T11:53:00.000Z';
const WEB_DEVELOPMENT_LASTMOD = '2026-12-22T19:49:00.000Z';
const AGENCY_GUIDE_LASTMOD = '2026-12-21T13:05:00.000Z';

interface StaticPage {
  url: string;
  priority: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  /** Overrides STATIC_PAGE_LASTMOD when the page surfaces dynamic content. */
  computedLastmod?: string;
  /** Overrides STATIC_PAGE_LASTMOD for a page whose copy changed at another date. */
  lastmod?: string;
  /** A change to a single translation leaves the others untouched. */
  lastmodByLocale?: Partial<Record<Locale, string>>;
}

export async function GET() {
  // Fetch dynamic lists once so we can derive accurate lastmod for index pages.
  const [publishedBlogs, projects] = await Promise.all([getPublishedBlogs(), getProjectsAction()]);

  const publishedProjects = projects.filter((p) => p.published);

  // Index pages' lastmod = most recent updatedAt/createdAt of the items they list.
  const blogIndexLastmod = maxLastmod(
    publishedBlogs.flatMap((b) => [b.updatedAt, b.createdAt]),
    STATIC_PAGE_LASTMOD,
  );
  const projectsIndexLastmod = maxLastmod(
    publishedProjects.flatMap((p) => [p.updatedAt, p.createdAt]),
    STATIC_PAGE_LASTMOD,
  );

  const staticPages: StaticPage[] = [
    { url: '', priority: '1.0', changefreq: 'weekly', lastmod: SERVICES_LASTMOD },
    { url: '/chi-siamo', priority: '0.8', changefreq: 'monthly' },
    { url: '/contatti', priority: '0.9', changefreq: 'monthly' },
    { url: '/inizia', priority: '0.9', changefreq: 'monthly' },
    { url: '/call-booking', priority: '0.7', changefreq: 'monthly' },
    { url: '/servizi', priority: '0.9', changefreq: 'monthly', lastmod: SERVICES_LASTMOD, lastmodByLocale: { it: '2026-12-22T20:08:00.000Z' } },
    { url: '/faq', priority: '0.7', changefreq: 'monthly', lastmodByLocale: { it: ANSWERS_LASTMOD } },
    {
      url: '/projects',
      priority: '0.8',
      changefreq: 'weekly',
      computedLastmod: projectsIndexLastmod,
    },
    {
      url: '/blog',
      priority: '0.8',
      changefreq: 'weekly',
      computedLastmod: blogIndexLastmod,
    },
    { url: '/privacy', priority: '0.3', changefreq: 'yearly', lastmod: '2026-11-22' },
    { url: '/cookie', priority: '0.3', changefreq: 'yearly', lastmod: '2026-09-29' },
    { url: '/terms', priority: '0.3', changefreq: 'yearly', lastmod: '2026-09-29' },
  ];

  const servicePages: StaticPage[] = [
    { url: '/servizi/sviluppo-web', priority: '0.9', changefreq: 'monthly', lastmod: SERVICES_LASTMOD, lastmodByLocale: { it: WEB_DEVELOPMENT_LASTMOD } },
    { url: '/servizi/e-commerce', priority: '0.9', changefreq: 'monthly', lastmod: SERVICES_LASTMOD, lastmodByLocale: { it: AGENCY_GUIDE_LASTMOD } },
    { url: '/servizi/design-ui-ux', priority: '0.9', changefreq: 'monthly', lastmod: SERVICES_LASTMOD, lastmodByLocale: { it: PADOVA_SERVICES_LASTMOD } },
    { url: '/servizi/seo-marketing', priority: '0.9', changefreq: 'monthly', lastmod: SERVICES_LASTMOD, lastmodByLocale: { it: ANSWERS_LASTMOD } },
    { url: '/servizi/ai-automazione', priority: '0.9', changefreq: 'monthly', lastmod: SERVICES_LASTMOD, lastmodByLocale: { it: ANSWERS_LASTMOD } },
    { url: '/servizi/manutenzione', priority: '0.8', changefreq: 'monthly', lastmod: SERVICES_LASTMOD, lastmodByLocale: { it: '2026-12-19' } },
    { url: '/servizi/hosting-cloud', priority: '0.8', changefreq: 'monthly', lastmod: SERVICES_LASTMOD },
    { url: '/servizi/consulenza', priority: '0.8', changefreq: 'monthly', lastmod: SERVICES_LASTMOD, lastmodByLocale: { it: AGENCY_GUIDE_LASTMOD } },
  ];

  /**
   * Italian-only pages. These call notFound() for any locale but `it`, so they
   * must be emitted once, without hreflang alternates pointing at URLs that 404.
   *
   * They target Italian-language queries on Italian slugs ("quanto costa un sito
   * web", "sito web impresa ristrutturazioni"); an English twin would be a thin
   * duplicate aimed at a market this domain has no realistic chance in.
   */
  const italianOnlyPages: StaticPage[] = [
    ...areaSlugs.map((area): StaticPage => ({
      url: areaPath(area), priority: '0.8', changefreq: 'monthly', lastmod: areasLastModified,
    })),
    { url: '/quanto-costa-un-sito-web', priority: '0.9', changefreq: 'monthly', lastmod: AGENCY_GUIDE_LASTMOD },
    { url: '/siti-web/come-scegliere-web-agency-padova', priority: '0.8', changefreq: 'monthly', lastmod: AGENCY_GUIDE_LASTMOD },
    { url: '/siti-web/edilizia', priority: '0.9', changefreq: 'monthly', lastmod: '2026-12-18' },
    { url: '/siti-web/imprese-di-costruzioni', priority: '0.8', changefreq: 'monthly', lastmod: '2026-12-18' },
    { url: '/siti-web/imprese-di-ristrutturazione', priority: '0.8', changefreq: 'monthly' },
    { url: '/siti-web/imprese-edili', priority: '0.8', changefreq: 'monthly', lastmod: SERVICES_LASTMOD },
    { url: '/siti-web/geometri', priority: '0.8', changefreq: 'monthly' },
    { url: '/dall-idea-al-progetto', priority: '0.8', changefreq: 'monthly' },
    { url: '/servizi/software-gestionale', priority: '0.8', changefreq: 'monthly', lastmod: SERVICES_LASTMOD },
    { url: '/servizi/sviluppo-nextjs-react', priority: '0.8', changefreq: 'monthly', lastmod: SERVICES_LASTMOD },
  ];

  const all = [...staticPages, ...servicePages];

  const blocks: string[] = [];
  for (const page of all) {
    const lastmod = page.computedLastmod ?? page.lastmod ?? STATIC_PAGE_LASTMOD;
    for (const locale of locales) {
      blocks.push(
        renderLocalizedUrl(
          {
            path: page.url,
            lastmod: page.lastmodByLocale?.[locale] ?? lastmod,
            changefreq: page.changefreq,
            priority: page.priority,
          },
          locale,
        ),
      );
    }
  }

  for (const page of italianOnlyPages) {
    blocks.push(
      renderDefaultLocaleUrl({
        path: page.url,
        lastmod: page.computedLastmod ?? page.lastmod ?? STATIC_PAGE_LASTMOD,
        changefreq: page.changefreq,
        priority: page.priority,
      }),
    );
  }

  return new Response(wrapUrlset(blocks), { headers: SITEMAP_HEADERS });
}
