import Link from 'next/link';
import { getLocale, setRequestLocale } from 'next-intl/server';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ClientMessages } from '@/components/i18n/client-messages';
import { BookCallButton } from '@/components/site/book-call-button';
import { NotFoundSuggestions } from '@/components/site/not-found-suggestions';
import { SectionEdge } from '@/components/site/section-edge';
import { getBlogsAction, getProjectsAction } from '@/lib/actions';
import type { Blog, Project } from '@/lib/definitions';
import type { SuggestionCandidate } from '@/lib/not-found-suggestions';
import { TOPIC_PAGES } from '@/lib/post-topic';
import { SERVICES, type ServiceSlug } from '@/lib/services-catalog';
import type { Locale } from '@/i18n/config';

const COPY = {
  it: {
    title: 'Questa pagina non c’è.',
    lead: 'Errore 404: forse l’indirizzo è cambiato, o c’è un errore di battitura. Da qui ritrovi quello che cercavi.',
    home: 'Torna alla home',
    call: 'Prenota una call',
    suggestions: 'Forse cercavi',
    kinds: { service: 'Servizio', sector: 'Per il tuo settore', guide: 'Guida', page: 'Pagina', post: 'Articolo', project: 'Progetto' },
    destinations: 'Oppure riparti da qui',
    links: [
      { href: '/servizi', label: 'Servizi', note: 'Siti, e-commerce, gestionali, SEO e altro' },
      { href: '/projects', label: 'Progetti', note: 'I lavori realizzati, con i casi studio' },
      { href: '/blog', label: 'Blog e guide', note: 'Prezzi, scelte tecniche e consigli pratici' },
      { href: '/contatti', label: 'Contatti', note: 'Scrivici, chiamaci o passa in studio' },
    ],
  },
  en: {
    title: 'This page isn’t here.',
    lead: 'Error 404: the address may have changed, or there may be a typo. You can find what you were looking for from here.',
    home: 'Back to the homepage',
    call: 'Book a call',
    suggestions: 'Were you looking for',
    kinds: { service: 'Service', sector: 'For your sector', guide: 'Guide', page: 'Page', post: 'Article', project: 'Project' },
    destinations: 'Or start again from here',
    links: [
      { href: '/servizi', label: 'Services', note: 'Websites, e-commerce, business software, SEO and more' },
      { href: '/projects', label: 'Projects', note: 'The work we’ve built, with case studies' },
      { href: '/blog', label: 'Blog and guides', note: 'Prices, technical choices and practical advice' },
      { href: '/contatti', label: 'Contact', note: 'Write, call or visit the studio' },
    ],
  },
} as const;

/** Every real page the suggestions may point to, in the visitor's language where it exists. */
async function candidates(lang: Locale): Promise<SuggestionCandidate[]> {
  const pages: SuggestionCandidate[] = TOPIC_PAGES.map((p) => {
    const slug = p.path.startsWith('/servizi/') ? (p.path.slice('/servizi/'.length) as ServiceSlug) : null;
    const english = lang === 'en' && slug && !SERVICES[slug].itOnly;
    return {
      href: `/${english ? 'en' : 'it'}${p.path}`,
      label: english ? SERVICES[slug].name.en : p.label,
      kind: p.kind,
    };
  });
  const core: [string, Record<Locale, string>][] = [
    ['/chi-siamo', { it: 'Chi siamo', en: 'About us' }],
    ['/contatti', { it: 'Contatti', en: 'Contact' }],
    ['/call-booking', { it: 'Prenota una call', en: 'Book a call' }],
    ['/faq', { it: 'Domande frequenti', en: 'FAQ' }],
    ['/inizia', { it: 'Inizia un progetto', en: 'Start a project' }],
    ['/privacy', { it: 'Informativa privacy', en: 'Privacy policy' }],
  ];
  for (const [path, label] of core) pages.push({ href: `/${lang}${path}`, label: label[lang], kind: 'page' });
  // Posts and case studies exist in Italian only; without them the suggestions just skip them.
  try {
    for (const b of (await getBlogsAction()) as Blog[]) {
      if (b.published) pages.push({ href: `/it/blog/${b.slug}`, label: b.title, kind: 'post' });
    }
  } catch {}
  try {
    for (const p of (await getProjectsAction()) as Project[]) {
      if (p.published) pages.push({ href: `/it/projects/${p.slug}`, label: p.title, kind: 'project' });
    }
  } catch {}
  return pages;
}

/**
 * The 404 for every address under /it and /en, and for unknown file-like
 * addresses (next.config rewrites them here). A navy band like the blog and
 * Chi siamo headers says what happened; below it, "Forse cercavi" guesses the
 * page from the address, and four destinations are the way back.
 */
export default async function NotFound() {
  let lang: Locale = 'it';
  try {
    lang = (await getLocale()) === 'en' ? 'en' : 'it';
    setRequestLocale(lang);
  } catch {
    lang = 'it';
  }
  const copy = COPY[lang];
  const pages = await candidates(lang);

  return (
    // The call button opens the booking dialog, which needs its copy in the browser.
    <ClientMessages locale={lang} namespaces={['bookingDialog', 'quoteDialog']}>
      <div className="bg-background text-foreground">
        <header data-dark-top className="relative overflow-clip bg-navy pb-24 pt-32 text-white md:pb-32 md:pt-40">
          <div aria-hidden className="pointer-events-none absolute -top-48 right-[-12%] h-[38rem] w-[38rem] rounded-full bg-blue-500/30 blur-[100px]" />
          <div className="container relative mx-auto max-w-5xl px-5 md:px-8">
            <h1 className="text-balance font-display text-[2.8rem] font-extrabold leading-[1] tracking-[-0.035em] sm:text-6xl lg:text-[4.5rem]">
              {copy.title}
            </h1>
            <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-white/75 md:text-xl md:leading-relaxed">{copy.lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/${lang}`}
                className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-primary px-7 text-base font-semibold text-primary-foreground shadow-lg shadow-black/20 transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
              >
                {copy.home}
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <BookCallButton className="inline-flex min-h-[52px] items-center justify-center rounded-xl px-7 text-base font-semibold text-white ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                {copy.call}
              </BookCallButton>
            </div>
          </div>
          <SectionEdge shape="arc" edge="bottom" />
        </header>

        <div className="container mx-auto max-w-5xl space-y-16 px-5 pb-24 pt-14 md:space-y-20 md:px-8 md:pb-32 md:pt-20">
          <NotFoundSuggestions candidates={pages} title={copy.suggestions} kinds={copy.kinds} />

          <section aria-labelledby="nf-destinations">
            <h2 id="nf-destinations" className="font-display text-2xl font-bold tracking-[-0.02em] md:text-[1.75rem]">
              {copy.destinations}
            </h2>
            <ul className="mt-6 grid border-t border-border sm:grid-cols-2 sm:gap-x-10">
              {copy.links.map((l) => (
                <li key={l.href} className="border-b border-border">
                  <Link
                    href={`/${lang}${l.href}`}
                    className="group flex items-start justify-between gap-4 py-5 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                  >
                    <span className="min-w-0">
                      <span className="block font-display text-lg font-semibold tracking-[-0.01em]">{l.label}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{l.note}</span>
                    </span>
                    <ArrowUpRight aria-hidden className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:rotate-45 group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </ClientMessages>
  );
}
