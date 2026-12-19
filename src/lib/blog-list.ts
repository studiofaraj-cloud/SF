import 'server-only';
import { getBlogBySlugAction, getBlogsAction } from '@/lib/actions';
import { googleVisibilityGuide, withEditorialUpdates } from '@/lib/blog-editorial';
import { estimateReadingTime } from '@/lib/tiptap-utils';
import type { Locale } from '@/i18n/config';
import type { Blog } from '@/lib/definitions';

/** What a list of posts shows: the summary fields, never the article body. */
export type BlogListItem = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  createdAt: string;
  minutes: number;
};

export function readingMinutes(content: Blog['content']): number {
  try {
    return estimateReadingTime(content);
  } catch {
    return 1;
  }
}

export function toListItem(b: Blog): BlogListItem {
  return {
    slug: b.slug,
    title: b.title,
    excerpt: b.excerpt ?? '',
    image: b.featuredImage ?? '',
    createdAt: b.createdAt,
    minutes: readingMinutes(b.content),
  };
}

/** Blog routes and sitemaps share one set of posts, separate from the homepage feed. */
export async function getPublishedBlogs(): Promise<Blog[]> {
  const blogs = (await getBlogsAction()) as Blog[];
  const published = blogs.filter((b) => b.published && b.slug !== googleVisibilityGuide.slug);
  return [googleVisibilityGuide, ...published.map(withEditorialUpdates)];
}

export async function getBlogPost(slug: string): Promise<Blog | null> {
  if (slug === googleVisibilityGuide.slug) return googleVisibilityGuide;
  const post: Blog | null = await getBlogBySlugAction(slug);
  return post ? withEditorialUpdates(post) : null;
}

/** Published posts, newest first. */
export async function getPublishedPosts(): Promise<BlogListItem[]> {
  const blogs = await getPublishedBlogs();
  return blogs
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map(toListItem);
}

export function formatPostDate(iso: string, locale: Locale): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat(locale === 'it' ? 'it-IT' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Rome',
  }).format(d);
}
