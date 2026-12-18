import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { ArrowRight, Paperclip } from 'lucide-react';
import { StructuredDataServer } from '@/components/seo/structured-data-server';
import { Button } from '@/components/ui/button';
import { getLocalizedPath, projectPath } from '@/lib/i18n-helpers';
import {
  generateMetadata as buildSEOMetadata,
  generateStructuredDataBreadcrumbList,
  generateStructuredDataService,
  siteConfig,
} from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

const TITLE = 'Sito web per impresa di costruzioni edili';
const DESCRIPTION =
  'Mostra i tuoi cantieri e ricevi richieste di preventivo online con foto e planimetrie. Sito su misura, SEO locale e codice sorgente di tua proprietà.';
const HUB = getLocalizedPath('/siti-web/edilizia', 'it');
const PAGE_URL = siteConfig.url + getLocalizedPath('/siti-web/imprese-di-costruzioni', 'it');

const FEATURES = [
  {
    title: 'Gallerie di cantieri',
    body: 'Una foto della casa finita dice poco su chi ha fatto cosa. Per ogni cantiere mostriamo le fasi dei lavori, il comune, i tempi e le opere di cui vi siete occupati. Chi cerca un’impresa per il grezzo può vedere le fondazioni, i solai e la copertura.',
  },
  {
    title: 'Preventivi online e richieste di sopralluogo',
    body: 'Il modulo vi indica da quale scheda di cantiere arriva la richiesta. Per una nuova costruzione chiediamo se c’è già un progetto. Per un ampliamento il cliente può allegare foto dello stato attuale. Decidete voi quando proporre un sopralluogo.',
  },
  {
    title: 'SEO locale per le zone che servite',
    body: 'Chi cerca «costruzione case a Padova» vuole capire se lavorate nella sua zona. Colleghiamo la pagina del servizio ai cantieri in provincia, con i dettagli delle opere e un recapito per parlare con voi.',
  },
  {
    title: 'Prestazioni anche da telefono',
    body: 'Ridimensioniamo le foto per lo schermo di chi le guarda e carichiamo le immagini più in basso mentre scorre la pagina. Verifichiamo da mobile quanto impiega la prima foto a comparire e se il modulo risponde subito al tocco.',
  },
];

const PROJECTS = [
  {
    name: 'GS Costruzioni & Ristrutturazioni',
    domain: 'gscostruzioni.ch',
    slug: 'sito-web-per-impresa-di-ristrutturazioni-in-ticino-gs-costruzioni-ristrutturazioni',
    body: 'Per l’impresa di Monte Carasso, in Canton Ticino, abbiamo sviluppato un sito in quattro lingue con codice su misura e SEO locale. Le richieste di preventivo online vengono archiviate nell’area di amministrazione.',
    detail: 'Nel test Lighthouse del progetto abbiamo registrato il 100% in Performance, il 100% in SEO e il 100% in Accessibilità.',
  },
  {
    name: 'Colosimo Peinture',
    domain: 'colosimo.ch',
    slug: 'sito-web-di-colosimo-peinture-a-ginevra',
    body: 'A Ginevra, Colosimo Peinture si occupa di ristrutturazioni e finiture interne. Il sito presenta i servizi di pittura, gessatura, posa di carta da parati e manutenzione e permette di chiedere un preventivo.',
    detail: 'Per questo progetto abbiamo usato JavaScript, Node.js, MySQL e Vercel.',
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'it') return {};

  return buildSEOMetadata({
    title: TITLE,
    description: DESCRIPTION,
    keywords: [TITLE.toLowerCase(), 'preventivi edili online', 'galleria cantieri', 'SEO locale per imprese edili'],
    url: PAGE_URL,
    locale,
    defaultLocaleOnly: true,
  });
}

export default async function ImpreseDiCostruzioniPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== 'it') notFound();
  setRequestLocale(locale);

  return (
    <div className="bg-background text-foreground">
      <StructuredDataServer
        id="imprese-di-costruzioni"
        data={[
          generateStructuredDataBreadcrumbList([
            { name: 'Home', url: siteConfig.url + '/it' },
            { name: 'Siti web per l’edilizia', url: siteConfig.url + HUB },
            { name: 'Imprese di costruzioni', url: PAGE_URL },
          ]),
          generateStructuredDataService(TITLE, DESCRIPTION, PAGE_URL, locale),
        ]}
      />

      <section className="container grid items-center gap-10 px-4 pb-12 pt-32 sm:px-6 sm:pt-40 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Link href={HUB} className="text-sm font-medium text-primary hover:underline">
            ← Edilizia e costruzioni
          </Link>
          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            {TITLE}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Chi sfoglia le foto dei vostri cantieri spesso ha in mente un lavoro simile.
            Dalla stessa pagina può chiedervi un preventivo, indicare il comune e allegare una planimetria.
          </p>
          <Button size="lg" asChild className="mt-8">
            <Link href={getLocalizedPath('/inizia', locale)}>
              Richiedi un preventivo <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <aside className="rounded-2xl bg-navy p-6 text-white sm:p-8 lg:col-span-5">
          <h2 className="text-xl font-semibold">Esempio di richiesta di sopralluogo</h2>
          <p className="mt-5 leading-relaxed">
            «Vorremmo ampliare la cucina al piano terra, come nella villetta che avete realizzato a Rubano.
            Possiamo fissare un sopralluogo?»
          </p>
          <dl className="mt-6 divide-y divide-white/20 text-sm">
            <div className="flex flex-wrap justify-between gap-2 py-3">
              <dt className="text-white/75">Comune</dt>
              <dd>Selvazzano Dentro (PD)</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-3">
              <dt className="text-white/75">Superficie da aggiungere</dt>
              <dd>24 m²</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 pt-3">
              <dt className="text-white/75">Allegati</dt>
              <dd className="flex items-center gap-2"><Paperclip aria-hidden className="h-4 w-4" />Pianta e due foto</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="container px-4 py-12 sm:px-6 md:px-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Dal cantiere al sopralluogo</h2>
        <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {FEATURES.map(({ title, body }) => (
            <div key={title}>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 max-w-prose leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container px-4 py-12 sm:px-6 md:px-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Due siti che abbiamo realizzato in Svizzera</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {PROJECTS.map(({ slug, name, domain, body, detail }) => (
            <article key={slug} className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h3 className="text-xl font-bold">{name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{domain}</p>
              <p className="mt-5 leading-relaxed">{body}</p>
              <p className="mb-6 mt-3 leading-relaxed text-muted-foreground">{detail}</p>
              <Link href={projectPath(slug)} className="mt-auto font-medium text-primary underline underline-offset-4">
                Guarda il progetto di {name}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="container px-4 pb-24 pt-6 sm:px-6 md:px-8">
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:p-10">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Codice su misura, senza template né WordPress</h2>
          <p className="mt-4 max-w-prose leading-relaxed">
            Partiamo dalle domande che fate al telefono e le trasformiamo nei campi del modulo.
            Scriviamo il codice per la vostra impresa e vi consegniamo tutti i sorgenti.
            La proprietà del codice resta vostra, anche se in futuro cambiate fornitore.
          </p>
          <Button size="lg" asChild className="mt-6 px-4 sm:px-8">
            <Link href={getLocalizedPath('/contatti', locale)}>
              Parliamo del sito <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
