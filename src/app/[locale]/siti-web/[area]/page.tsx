import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { StructuredDataServer } from '@/components/seo/structured-data-server';
import { FaqList } from '@/components/site/service-faq';
import { ServiceQuoteButton } from '@/components/site/service-quote-button';
import { generateMetadata as buildMetadata, generateStructuredDataBreadcrumbList, generateStructuredDataService, siteConfig } from '@/lib/seo';
import { areaPath, areaSlugs, webAreas } from '@/lib/web-areas';
import { landings } from './landings';

type Props = { params: Promise<{ locale: string; area: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return areaSlugs.map(area => ({ locale: 'it', area }));
}

async function resolveLanding(params: Props['params']) {
  const { locale, area } = await params;
  const slug = areaSlugs.find(key => key === area);
  if (locale !== 'it' || !slug) notFound();
  const name = webAreas[slug];
  const where = slug === 'veneto' ? 'in Veneto' : `a ${name}`;
  return { slug, name, title: `Realizzazione siti web ${where}`, url: siteConfig.url + '/it' + areaPath(slug), page: landings[slug] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, name, page, url } = await resolveLanding(params);
  return buildMetadata({
    title, url, description: page.description, locale: 'it', defaultLocaleOnly: true,
    keywords: [title, `creazione siti web ${name}`, page.focus],
  });
}

const link = 'font-semibold underline decoration-primary/60 underline-offset-4 hover:decoration-current';
const heading = 'font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl';
const split = 'grid gap-8 border-t border-border pt-10 lg:grid-cols-[2fr_3fr] lg:gap-16';

export default async function AreaPage({ params }: Props) {
  const { slug, name, title, page, url } = await resolveLanding(params);
  setRequestLocale('it');
  const service = {
    ...generateStructuredDataService(title, page.lead, url, 'it'),
    name: title,
    areaServed: { '@type': slug === 'veneto' ? 'AdministrativeArea' : 'City', name },
  };
  const crumb = generateStructuredDataBreadcrumbList([
    { name: 'Home', url: siteConfig.url + '/it' },
    { name: 'Servizi', url: siteConfig.url + '/it/servizi' },
    { name: title, url },
  ]);
  const [client, project, summary] = page.project;
  const quote = <ServiceQuoteButton service="sviluppo-web" label="Chiedi un preventivo gratuito" message={page.message} />;
  return (
    <article className="container mx-auto max-w-7xl space-y-20 px-5 pb-24 pt-32 md:space-y-28 md:px-8 md:pt-40">
      <StructuredDataServer id={`web-${slug}`} data={[service, crumb]} />
      <header className="grid items-center gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <div className="space-y-7">
          <nav aria-label="Percorso" className="text-sm text-muted-foreground">
            <Link href="/it/servizi" className="hover:underline">Servizi</Link> / {name}
          </nav>
          <h1 className="font-display text-[clamp(2.5rem,5.6vw,5rem)] font-bold leading-[1.03] tracking-[-0.045em]">{title}</h1>
          <p className="max-w-2xl text-lg leading-relaxed md:text-xl">{page.lead}</p>
          <div className="flex flex-wrap items-center gap-6">{quote}<a className={link} href="#progetto">Vedi il progetto</a></div>
        </div>
        <figure className="rounded-2xl bg-navy p-6 text-white md:p-9">
          <figcaption className="space-y-3 pb-6">
            <span className="font-mono text-sm text-white/75">Esempio di richiesta dal sito</span>
            <strong className="block font-display text-3xl tracking-tight">{page.example}</strong>
          </figcaption>
          <dl>
            {page.fields.map(([label, value]) => (
              <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-white/20 py-4">
                <dt className="text-white/75">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </figure>
      </header>
      <section className={split}>
        <h2 className={heading}>{page.heading}</h2>
        <div className="space-y-9">
          {page.steps.map(([topic, body]) => (
            <div key={topic}>
              <h3 className="font-display text-2xl font-semibold tracking-tight">{topic}</h3>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
          <Link className={link} href={'/it' + page.related[1]}>{page.related[0]}</Link>
        </div>
      </section>
      <section id="progetto" className="scroll-mt-28 space-y-5 border-l-4 border-primary pl-6 md:pl-10">
        <h2 className={heading}>{client}</h2>
        <p className="max-w-3xl text-lg leading-relaxed">{summary}</p>
        <Link className={link} href={'/it/projects/' + project}>Esplora il caso studio di {client}</Link>
      </section>
      <section className={split}>
        <h2 className={heading}>Domande frequenti</h2>
        <FaqList id={`faq-${slug}`} faqs={page.faq.map(([question, answer]) => ({ question, answer }))} />
      </section>
      <section className="space-y-6 rounded-2xl bg-muted p-6 md:p-12">
        <h2 className={heading}>{page.prompt}</h2>
        <p className="max-w-2xl text-lg leading-relaxed">Raccontaci come lavori e, se hai un sito, mandaci il link. Da Padova ti seguiamo anche a distanza. Scriviamo il codice su misura, senza template, e alla consegna è tuo.</p>
        <div className="flex flex-wrap items-center gap-6">{quote}<Link className={link} href="/it/quanto-costa-un-sito-web">Come valutare i costi</Link></div>
      </section>
      <nav aria-label="Altre zone servite" className="flex flex-wrap gap-x-6 gap-y-4 border-t border-border pt-8">
        <Link className={link} href="/it/servizi/sviluppo-web">Siti web a Padova</Link>
        {areaSlugs.filter(key => key !== slug).map(key => (
          <Link className={link} href={'/it' + areaPath(key)} key={key}>{webAreas[key]}</Link>
        ))}
      </nav>
    </article>
  );
}
