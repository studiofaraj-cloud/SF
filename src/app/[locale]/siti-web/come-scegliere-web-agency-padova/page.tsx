import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { StructuredDataServer } from '@/components/seo/structured-data-server';
import { FaqList } from '@/components/site/service-faq';
import { WebComparison } from '@/components/site/service-web-sections';
import { Button } from '@/components/ui/button';
import { CONTACT, OPEN_IN_MAPS_URL } from '@/lib/contact-info';
import {
  generateMetadata as buildMetadata,
  generateStructuredDataArticle,
  generateStructuredDataPageBreadcrumb,
  siteConfig,
} from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };
const path = '/siti-web/come-scegliere-web-agency-padova';
const url = `${siteConfig.url}/it${path}`;
const title = 'Come scegliere una web agency a Padova';
const description = 'Cinque verifiche per confrontare le agenzie web di Padova, con una prova da fare sul telefono e tre progetti da esaminare prima di chiedere un preventivo.';
const published = '2026-12-21T13:05:00.000Z';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).locale !== 'it') return {};
  return buildMetadata({
    title, description, url, locale: 'it', defaultLocaleOnly: true,
    type: 'article', publishedTime: published, author: siteConfig.name,
  });
}

const checks = [
  ['Referente', 'Chi risponde se cambia una funzione a metà progetto?', 'Il nome di chi segue il lavoro e come si approvano tempi e costi extra.'],
  ['Ricerca locale', 'Su quale pagina arriva chi cerca il mio servizio a Padova?', 'Una pagina con lavori pertinenti, comuni serviti e un modo per chiedere un appuntamento.'],
  ['Contatti', 'Dove finisce una richiesta inviata dal telefono?', 'Una prova completa, dalla conferma al cliente alla ricezione in azienda.'],
  ['Autonomia', 'Come aggiungo un lavoro o modifico un prodotto?', 'Una dimostrazione con un account come quello che userai tu.'],
  ['Consegna', 'Cosa resta a me se cambio fornitore?', 'Un elenco scritto di accessi, licenze, codice, dati esportabili e costi di rinnovo.'],
];

const examples = [
  {
    need: 'Ricevere richieste di sopralluogo',
    name: 'A-Infissi a Gambettola',
    href: '/it/projects/sito-web-per-serramentista-in-romagna-a-infissi-gambettola',
    work: 'Per il serramentista romagnolo abbiamo affiancato alle pagine prodotto 20 cataloghi sfogliabili e un modulo per i sopralluoghi.',
    test: 'Scegli un serramento dal telefono e verifica quanti passaggi servono per chiedere un sopralluogo.',
  },
  {
    need: 'Aggiornare il catalogo in autonomia',
    name: 'MiniCar di Ali Ibrahim a Milano',
    href: '/it/projects/sito-web-e-gestionale-per-concessionaria-auto-usate-minicar-di-ali-ibrahim',
    work: 'La concessionaria gestisce il catalogo delle auto tramite un’area riservata. Il progetto comprende anche l’invio automatico di email.',
    test: 'Chiedi una dimostrazione di cosa succede alla scheda di un’auto quando viene venduta.',
  },
  {
    need: 'Vendere direttamente online',
    name: 'Olio di Valeria',
    href: '/it/projects/ecommerce-personalizzato-di-olio-di-valeria',
    work: 'Per l’azienda agricola abbiamo integrato i pagamenti con Stripe in un negozio con oltre 20 pagine di contenuti.',
    test: 'Parti dal racconto di un prodotto e controlla se riesci a scegliere il formato e capire il totale prima di pagare.',
  },
];

const questions = [
  {
    question: 'Meglio un freelance o una web agency per una piccola impresa di Padova?',
    answer: 'Per un sito semplice può bastare un freelance che segua anche la manutenzione. Se devi coordinare catalogo, pagamenti e gestionale, chiedi chi si occupa di ogni integrazione e chi verifica che funzionino insieme. In entrambi i casi chiarisci chi interviene quando il referente è assente.',
  },
  {
    question: 'Come confronto due preventivi se uno include la SEO e l’altro la quota a parte?',
    answer: 'Chiedi quali pagine verranno scritte, chi cura il profilo dell’attività su Google e come verranno misurate le richieste. Separa le attività di lancio dal lavoro mensile. Per confrontare il primo anno somma sviluppo, costi iniziali, dodici mensilità e rinnovi dovuti nel periodo, evitando di contare due volte i servizi inclusi.',
  },
  {
    question: 'Cosa porto al primo incontro con l’agenzia?',
    answer: 'Porta una richiesta tipica senza dati personali, un esempio di lavoro, l’elenco delle zone che servi e una descrizione di come gestisci oggi i contatti. Se vendi online, aggiungi un prodotto con le sue varianti e le regole di spedizione.',
  },
];

const link = 'font-medium text-primary underline underline-offset-4';
const heading = 'text-2xl font-bold tracking-tight sm:text-3xl';

export default async function AgencyGuide({ params }: Props) {
  if ((await params).locale !== 'it') notFound();
  setRequestLocale('it');
  const messages = (await getMessages({ locale: 'it' })) as Record<string, any>;

  return (
    <article className="container mx-auto max-w-5xl space-y-14 px-5 pb-24 pt-32 md:px-8 md:pt-40">
      <StructuredDataServer id="guida-agenzia-padova" data={[
        generateStructuredDataArticle(title, description, url, siteConfig.ogImage, published),
        generateStructuredDataPageBreadcrumb('it', { name: title, path }),
      ]} />
      <header className="max-w-3xl space-y-5">
        <p className="text-sm text-muted-foreground">
          <Link className={link} href="/it/chi-siamo">Studio Faraj</Link> · <time dateTime={published}>21 dicembre 2026</time>
        </p>
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">{title}</h1>
        <p className="text-lg leading-relaxed">
          Per scegliere una web agency a Padova, chiedi a ogni candidato di mostrarti come gestirebbe
          la stessa richiesta di un tuo cliente. Confronta un progetto pubblicato, le attività incluse
          nel primo anno e gli accessi che riceverai alla consegna.
        </p>
      </header>

      <section id="prova" className="scroll-mt-24 space-y-4 border-l-4 border-primary pl-5 md:pl-8">
        <h2 className={heading}>Una prova da fare insieme, dal telefono</h2>
        <blockquote className="text-xl font-medium">«Abito a Vigonza e devo sostituire tre finestre. Venite a prendere le misure? Come fisso un appuntamento?»</blockquote>
        <p className="leading-relaxed text-muted-foreground">
          Immagina di avere uno showroom a Padova. Chiedi all’agenzia di partire dalla pagina dei serramenti,
          trovare la zona coperta e mostrarti in un ambiente di prova come arriva la richiesta a chi organizza
          le uscite. Se il comune manca, il tuo team dovrà richiamare anche solo per capire se può intervenire.
        </p>
        <p>Per approfondire, vedi come lavoriamo sulla <Link className={link} href="/it/servizi/seo-marketing">SEO locale a Padova</Link>.</p>
      </section>

      <section id="confronto" className="scroll-mt-24">
        <h2 className={heading}>Cinque verifiche per confrontare le agenzie</h2>
        <p className="my-4 text-muted-foreground">Per ogni voce annota cosa hai visto in una prova, cosa è scritto nell’offerta e cosa resta da chiarire.</p>
        <ol>
          {checks.map(([topic, question, evidence], i) => (
            <li key={topic} className="grid gap-2 border-t py-5 md:grid-cols-[1fr_2fr_2fr] md:gap-6">
              <h3 className="font-semibold"><span className="mr-2 font-mono text-primary">0{i + 1}</span>{topic}</h3>
              <p>{question}</p>
              <p className="text-muted-foreground">{evidence}</p>
            </li>
          ))}
        </ol>
        <Link className={link} href="/it/quanto-costa-un-sito-web">Come leggere i costi di un sito web</Link>
      </section>

      <WebComparison m={messages.services.webDevelopment.v2} embedded />

      <section id="progetti" className="scroll-mt-24 space-y-6">
        <h2 className={heading}>Cosa guardare nel portfolio di un’agenzia?</h2>
        <p>Abbiamo scelto tre lavori di Studio Faraj in base a quello che il cliente deve poter fare sul sito.</p>
        <div className="grid gap-8 md:grid-cols-3">
          {examples.map(example => (
            <div key={example.href} className="space-y-3 border-t-2 border-primary pt-5">
              <h3 className="text-xl font-semibold">{example.need}</h3>
              <Link className={link} href={example.href}>{example.name}</Link>
              <p className="leading-relaxed text-muted-foreground">{example.work}</p>
              <p>{example.test}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className={heading}>Prima del preventivo</h2>
        <FaqList faqs={questions} id="faq-guida-agenzia" />
      </section>

      <section className="space-y-5 rounded-2xl bg-secondary/50 p-6 md:p-10">
        <h2 className={heading}>Vuoi confrontare due proposte a Padova?</h2>
        <p>Con la <Link className={link} href="/it/servizi/consulenza">consulenza informatica</Link> possiamo esaminare anche offerte di altri fornitori.
          Se parti da zero, possiamo valutare insieme un <Link className={link} href="/it/servizi/sviluppo-web">sito aziendale</Link> o un <Link className={link} href="/it/servizi/e-commerce">e-commerce su misura</Link>.</p>
        <address className="not-italic">
          Studio Faraj · <a className={link} href={OPEN_IN_MAPS_URL}>Via Ludovico Ariosto 42, 35128 Padova</a>
          <br /><a className={link} href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a>
        </address>
        <Button asChild size="lg"><Link href="/it/call-booking">Prenota una prima chiamata gratuita</Link></Button>
      </section>
    </article>
  );
}
