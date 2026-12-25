import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { ArrowUpRight, Check, Star } from 'lucide-react';
import { fetchGoogleReviews } from '@/lib/google-reviews';
import { OPEN_IN_MAPS_URL } from '@/lib/contact-info';
import { ReviewAvatar } from '@/components/site/review-avatar';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { StructuredDataServer } from '@/components/seo/structured-data-server';
import { FaqList } from '@/components/site/service-faq';
import { ServiceQuoteButton } from '@/components/site/service-quote-button';
import { generateMetadata as buildMetadata, generateStructuredDataBreadcrumbList, generateStructuredDataService, siteConfig } from '@/lib/seo';
import { areaPath, areaSlugs, webAreas, type WebArea } from '@/lib/web-areas';
import { landings } from './landings';
import { DemoGallery, SitePreview } from './site-preview';
import founder from './hussein-faraj.png';
import hotel from './palazzo-aurelia.png';
import fashion from './velora.png';
import infissi from '../../../../../public/assets/landing-work/a-infissi.jpg';
import novametris from '../../../../../public/assets/landing-work/novametris.jpg';
import olio from '../../../../../public/assets/landing-work/olio-di-valeria.jpg';
import napoli from '../../../../../public/assets/landing-work/bella-napoli.webp';
import gs from '../../../../../public/assets/landing-work/gs-costruzioni.jpg';
import miniCar from '../../../../../public/assets/landing-work/minicar.jpg';
import infissiPhone from '../../../../../public/assets/landing-work/a-infissi-mobile.jpg';
import novaPhone from '../../../../../public/assets/landing-work/novametris-mobile.jpg';
import olioPhone from '../../../../../public/assets/landing-work/olio-di-valeria-mobile.jpg';
import gsPhone from '../../../../../public/assets/landing-work/gs-costruzioni-mobile.jpg';
import carPhone from '../../../../../public/assets/landing-work/minicar-mobile.jpg';

export const revalidate = 86400;

const phones = {
  veneto: infissiPhone, vicenza: novaPhone, treviso: olioPhone,
  venezia: undefined, verona: gsPhone, milano: carPhone,
};

const highlights = {
  veneto: { tint: '#72a9e85c', result: '20 cataloghi sfogliabili di 6 marchi', test: 'Un cliente di Cittadella sceglie un infisso. Come arriva la richiesta alla squadra che copre il suo comune?' },
  vicenza: { tint: '#b5d34852', result: 'Rilievi topografici e laser scanner 3D', test: 'Un responsabile acquisti invia il disegno di un pezzo. Chi riceve il file e come distingue il prototipo dalla serie?' },
  treviso: { tint: '#e9bc565e', result: 'Oltre 20 pagine e pagamenti Stripe', test: 'Un negoziante vuole un campione, un privato vuole comprare. Come li accompagniamo dalla stessa scheda a due ordini diversi?' },
  venezia: { tint: '#e28b5b54', result: 'Menu digitale e prenotazioni online', test: 'Un ospite cerca un tavolo dal telefono. Riesce a leggere il menu e a richiedere un orario nella sua lingua?' },
  verona: { tint: '#ec907950', result: '4 lingue e 36 pagine indicizzabili', test: 'Un distributore riapre il link dello stand a fiera finita. Come ritrova il prodotto e il referente del suo mercato?' },
  milano: { tint: '#74afe975', result: 'Catalogo aggiornabile e area riservata', test: 'Un cliente prenota una prova da una scheda auto. Cosa vede il venditore quando apre la richiesta?' },
};

const work = {
  veneto: infissi, vicenza: novametris, treviso: olio,
  venezia: napoli, verona: gs, milano: miniCar,
};

const relatedWork: Record<WebArea, [WebArea, WebArea]> = {
  veneto: ['verona', 'milano'],
  vicenza: ['veneto', 'verona'],
  treviso: ['milano', 'veneto'],
  venezia: ['treviso', 'verona'],
  verona: ['vicenza', 'milano'],
  milano: ['treviso', 'veneto'],
};

const demos = [
  {
    name: 'Palazzo Aurelia', image: hotel, title: 'Hotel',
    service: 'sviluppo-web', message: 'Mi interessa il concept Palazzo Aurelia. Vorrei parlare del sito e delle prenotazioni per la mia struttura.',
  },
  {
    name: 'Vélora', image: fashion, title: 'E-commerce',
    service: 'e-commerce', message: 'Ho visto il concept Vélora. Vorrei valutare un e-commerce per la mia collezione.',
  },
];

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
    ...generateStructuredDataService(title, page.description, url, 'it'),
    name: title,
    areaServed: { '@type': slug === 'veneto' ? 'AdministrativeArea' : 'City', name },
  };
  const crumb = generateStructuredDataBreadcrumbList([
    { name: 'Home', url: siteConfig.url + '/it' },
    { name: 'Servizi', url: siteConfig.url + '/it/servizi' },
    { name: title, url },
  ]);
  const place = await fetchGoogleReviews('it');
  // The feed can be curated. Only show attributable quotes, never infer a profile rating.
  const reviews = place.reviews.filter(r =>
    r.text?.trim() && r.authorDisplayName && /^https:\/\/(www\.)?google\.com\/maps\/contrib\//.test(r.authorUri)
  ).slice(0, 3);
  const conceptOrder = slug === 'treviso' || slug === 'milano' ? [...demos].reverse() : demos;
  const quote = <ServiceQuoteButton service="sviluppo-web" label="Chiedi un preventivo gratuito" message={page.message} />;
  return (
    <article className="container mx-auto max-w-7xl space-y-16 px-5 pb-24 pt-24 md:space-y-24 md:px-8 md:pt-28">
      <StructuredDataServer id={`web-${slug}`} data={[service, crumb]} />
      <header className="grid items-center gap-8 lg:grid-cols-[5fr_6fr]">
        <div className="space-y-6">
          <nav aria-label="Percorso" className="text-sm text-muted-foreground">
            <Link href="/it/servizi" className="hover:underline">Servizi</Link> / {name}
          </nav>
          <h1 className="font-display text-[clamp(2.2rem,4.9vw,4.35rem)] font-bold leading-[1.03] tracking-[-0.045em]">{title}</h1>
          <p className="max-w-2xl text-lg leading-relaxed md:text-xl">{page.lead}</p>
          <div className="flex flex-wrap items-center gap-5">{quote}<a className={link} href="#lavori">Guarda i lavori</a></div>
          <p className="text-sm text-muted-foreground">Risposta entro 24 ore lavorative · Studio a Padova</p>
          {reviews.length > 0 && (
            <a href="#recensioni" className="inline-flex items-center gap-3 text-sm font-medium hover:underline">
              <span className="flex -space-x-2" aria-hidden>
                {reviews.map(r => <ReviewAvatar key={r.authorUri} name={r.authorDisplayName} photo={r.authorPhotoUri} />)}
              </span>
              Cosa dicono i clienti ↓
            </a>
          )}
        </div>
        <DemoGallery demos={conceptOrder} />
      </header>
      <section id="lavori" className="scroll-mt-28 space-y-8 border-t border-border pt-10">
        <h2 className={heading}>Siti che abbiamo realizzato per i nostri clienti</h2>
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-6">
          {[slug, ...relatedWork[slug]].map(area => {
            const [client, path, body] = landings[area].project;
            const { tint, result } = highlights[area];
            return (
              <article key={area} className="min-w-0 space-y-4" style={{ '--project-tint': tint } as CSSProperties}>
                <SitePreview image={work[area]} mobile={phones[area]} label={area === 'venezia' ? 'Anteprima d’archivio' : result} framed />
                <h3 className="font-display text-xl font-bold">
                  <Link className={link} href={'/it/projects/' + path}>{client} <ArrowUpRight aria-hidden className="inline h-4 w-4" /></Link>
                </h3>
                <p className="leading-relaxed text-muted-foreground">{body}</p>
              </article>
            );
          })}
        </div>
      </section>
      {reviews.length > 0 && (
        <section id="recensioni" className="scroll-mt-28 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <h2 className={heading}>Chi ha lavorato con noi</h2>
            <a className={link} href={OPEN_IN_MAPS_URL} target="_blank" rel="noopener noreferrer">Vedi il profilo su Google Maps ↗</a>
          </div>
          <div className="grid gap-8 md:grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
            {reviews.map(r => (
              <figure key={r.authorUri} className="border-t border-border pt-5">
                <figcaption className="flex items-center gap-3">
                  <ReviewAvatar name={r.authorDisplayName} photo={r.authorPhotoUri} />
                  <div>
                    <a href={r.authorUri} rel="noopener noreferrer" target="_blank" className="font-semibold hover:underline">{r.authorDisplayName}</a>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star aria-hidden className="h-4 w-4 fill-amber-400 text-amber-500" />{r.rating}/5 · Google
                    </div>
                  </div>
                </figcaption>
                <blockquote className="mt-5 max-h-60 overflow-y-auto pe-3 leading-relaxed" tabIndex={0}>“{r.text}”</blockquote>
              </figure>
            ))}
          </div>
        </section>
      )}
      <section className={split}>
        <div>
          <h2 className={heading}>{page.heading}</h2>
          <figure className="mt-8 rounded-2xl bg-muted p-6">
            <figcaption className="mb-4 font-semibold">Esempio · {page.example}</figcaption>
            <dl>
              {page.fields.map(([label, value]) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-border py-3">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
        <div className="space-y-9">
          {page.steps.map(([topic, body]) => (
            <div key={topic}>
              <h3 className="font-display text-2xl font-semibold tracking-tight">{topic}</h3>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
          <div className="border-l-4 border-primary pl-6">
            <p className="text-lg leading-relaxed">{highlights[slug].test}</p>
            <Link href="/it/call-booking" className={`mt-4 inline-block ${link}`}>Parliamone in una chiamata gratuita di 30 minuti</Link>
          </div>
          <Link className={link} href={'/it' + page.related[1]}>{page.related[0]}</Link>
        </div>
      </section>

      <section className="grid items-end overflow-hidden rounded-2xl bg-gradient-to-br from-[#08142e] to-[#244887] text-white md:grid-cols-[3fr_2fr]">
        <div className="space-y-6 p-7 md:self-center lg:p-14">
          <h2 className={heading}>Piacere, sono Hussein Faraj.</h2>
          <p className="max-w-lg text-lg leading-relaxed">Ho fondato Studio Faraj nel 2020. Al primo incontro ti chiedo di mostrarmi come lavori oggi. Insieme scegliamo cosa mettere online subito e cosa può aspettare.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link className="rounded-xl bg-white px-5 py-4 font-semibold text-[#08142e] hover:bg-blue-50" href="/it/call-booking">Prenota 30 minuti gratuiti</Link>
            <Link className={link} href="/it/chi-siamo">Conosci lo studio</Link>
          </div>
        </div>
        <Image src={founder} alt="Hussein Faraj, fondatore di Studio Faraj" sizes="(min-width: 1024px) 460px, 80vw" className="mx-auto mt-4 h-auto w-full max-w-sm" />
      </section>
      <section className={split}>
        <h2 className={heading}>Cosa ricevi, dal preventivo alla consegna</h2>
        <div className="space-y-7">
          {[
            ['Un preventivo leggibile', 'Indichiamo quali pagine e funzioni sono incluse. Teniamo separati il lavoro iniziale e le spese ricorrenti per dominio, hosting e assistenza.'],
            ['Una prova sul tuo telefono', 'Prima del lancio proviamo insieme il percorso di un cliente. Controlliamo anche che la richiesta arrivi al referente giusto.'],
            ['Il codice e gli accessi', 'Il codice sorgente è tuo. Ti consegniamo il repository, la documentazione e gli accessi. Se hai un pannello di gestione, ti mostriamo come aggiornare i contenuti.'],
          ].map(([label, body]) => (
            <div key={label} className="flex gap-4">
              <Check aria-hidden className="mt-1 shrink-0 text-primary" />
              <div><h3 className="font-display text-xl font-bold">{label}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{body}</p></div>
            </div>
          ))}
          <Link className={link} href="/it/quanto-costa-un-sito-web">Quali voci incidono sul prezzo?</Link>
        </div>
      </section>
      <section className={split}>
        <h2 className={heading}>Domande frequenti</h2>
        <FaqList id={`faq-${slug}`} faqs={page.faq.map(([question, answer]) => ({ question, answer }))} />
      </section>
      <section className="space-y-6 rounded-2xl bg-muted p-6 md:p-12">
        <h2 className={heading}>{page.prompt}</h2>
        <p className="max-w-2xl text-lg leading-relaxed">Bastano due righe e il link al tuo sito, se ne hai uno. Entro 24 ore lavorative ti rispondiamo con le domande che ci servono per preparare il preventivo gratuito.</p>
        <div className="flex flex-wrap items-center gap-6">{quote}<Link className={link} href="/it/call-booking">Preferisci parlarne a voce?</Link></div>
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
