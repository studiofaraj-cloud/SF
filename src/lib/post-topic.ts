import type { Blog } from '@/lib/definitions';
import { SECTOR_PAGES, type SectorSlug } from '@/lib/project-links';
import { SERVICES, SERVICE_GROUPS, type ServiceSlug } from '@/lib/services-catalog';
import { parseTiptap, type TiptapNode } from '@/lib/tiptap-outline';

/**
 * Which page of the site a blog post works for: one service page, one sector
 * page or the price guide. It decides the box at the end of the post (a link
 * to that page, with the words people search for) and which posts are shown
 * as related. Posts exist to send readers, and ranking signals, to the page
 * that owns the search (see the query → page owners in the SEO notes).
 *
 * A post's `topic` field sets it; without one, the first link in the text to
 * such a page decides. Italian only, like the posts.
 */

export type TopicPage = {
  /** Unprefixed path, e.g. /servizi/seo-marketing. */
  path: string;
  /** Link text: the words people search for. */
  label: string;
  line: string;
  kind: 'service' | 'sector' | 'guide';
  /** Pages in the same family count as near topics for related posts. */
  family: string;
};

/** Link text for each service page, matching the searches it should win. */
const SERVICE_LABELS: Record<ServiceSlug, string> = {
  'sviluppo-web': 'Sviluppo siti web a Padova',
  'e-commerce': 'Realizzazione e-commerce su misura',
  'software-gestionale': 'Software gestionale su misura',
  'sviluppo-nextjs-react': 'Sviluppo Next.js e React',
  'design-ui-ux': 'Web designer a Padova',
  'seo-marketing': 'SEO e web marketing a Padova',
  'ai-automazione': 'AI e automazione per le aziende',
  'hosting-cloud': 'Hosting e cloud gestiti',
  manutenzione: 'Manutenzione siti web',
  consulenza: 'Consulenza informatica a Padova',
};

const SECTOR_LINES: Record<SectorSlug, string> = {
  'imprese-di-costruzioni': 'Dalle schede dei cantieri alle richieste di preventivo online, con due esempi di siti realizzati in Svizzera.',
  edilizia: 'Siti per imprese edili, studi tecnici e imprese specializzate: cantieri, certificazioni e richieste di preventivo.',
  'imprese-edili': 'Attestazione SOA e certificazioni in evidenza, portfolio cantieri e una sezione «Lavora con noi» che porta candidature.',
  geometri: 'Una pagina per ogni pratica, credenziali in evidenza e moduli che qualificano le richieste.',
  'imprese-di-ristrutturazione': 'Galleria prima e dopo, schede cantiere e richiesta di sopralluogo dal telefono.',
};

const groupOf = (slug: ServiceSlug) => SERVICE_GROUPS.find((g) => g.services.includes(slug))?.id ?? 'build';

export const TOPIC_PAGES: TopicPage[] = [
  ...(Object.keys(SERVICES) as ServiceSlug[]).map((slug) => ({
    path: `/servizi/${slug}`,
    label: SERVICE_LABELS[slug],
    line: SERVICES[slug].line.it,
    kind: 'service' as const,
    family: groupOf(slug),
  })),
  ...(Object.keys(SECTOR_PAGES) as SectorSlug[]).map((slug) => ({
    path: `/siti-web/${slug}`,
    label: SECTOR_PAGES[slug],
    line: SECTOR_LINES[slug],
    kind: 'sector' as const,
    family: 'sector',
  })),
  {
    path: '/quanto-costa-un-sito-web',
    label: 'Quanto costa un sito web',
    line: 'Cosa determina davvero il prezzo: pagine, design, funzioni, integrazioni e costi ricorrenti.',
    kind: 'guide',
    family: 'build',
  },
];

const BY_PATH = new Map(TOPIC_PAGES.map((p) => [p.path, p]));

/** `https://studiofaraj.it/it/servizi/x?y#z` → `/servizi/x`; anything else → null. */
export function topicPathOf(href: string | undefined | null): string | null {
  if (!href) return null;
  const path = href
    .trim()
    .replace(/^https?:\/\/(www\.)?studiofaraj\.it/i, '')
    .replace(/[?#].*$/, '')
    .replace(/^\/(it|en)(?=\/)/, '')
    .replace(/\/+$/, '');
  return BY_PATH.has(path) ? path : null;
}

function firstTopicLink(nodes: TiptapNode[] | undefined): string | null {
  for (const node of nodes ?? []) {
    for (const mark of node.marks ?? []) {
      if (mark.type === 'link') {
        const path = topicPathOf((mark.attrs as { href?: string } | undefined)?.href);
        if (path) return path;
      }
    }
    const inner = firstTopicLink(node.content);
    if (inner) return inner;
  }
  return null;
}

/** The page a post works for, or null when it names none and links to none. */
export function postTopic(post: Pick<Blog, 'topic' | 'content'>): TopicPage | null {
  const chosen = topicPathOf(post.topic);
  if (chosen) return BY_PATH.get(chosen)!;
  const doc = parseTiptap(post.content);
  const linked = doc ? firstTopicLink(doc.content) : null;
  return linked ? BY_PATH.get(linked)! : null;
}

/**
 * Up to `count` other published posts: same topic first, then the same
 * family (e.g. other "build" services, other sectors), then the newest. Newest
 * first inside each tier, so older posts keep receiving links from new ones.
 */
export function relatedPosts(current: Blog, all: Blog[], count = 3): Blog[] {
  const topic = postTopic(current);
  const newest = (a: Blog, b: Blog) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  const tier = (post: Blog) => {
    if (!topic) return 2;
    const other = postTopic(post);
    if (other?.path === topic.path) return 0;
    if (other?.family === topic.family) return 1;
    return 2;
  };
  return all
    .filter((b) => b.published && b.slug !== current.slug)
    .map((b) => ({ b, t: tier(b) }))
    .sort((x, y) => x.t - y.t || newest(x.b, y.b))
    .slice(0, count)
    .map(({ b }) => b);
}
