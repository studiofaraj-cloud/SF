import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { ClientMessages } from '@/components/i18n/client-messages';
import { StructuredDataServer } from '@/components/seo/structured-data-server';
import { FaqSection } from '@/components/site/service-faq';
import { ServicePage, type ServicePageContent } from '@/components/site/service-page';
import { getServiceProof } from '@/lib/service-content';
import {
  generateMetadata as buildSEOMetadata,
  generateStructuredDataBreadcrumbList,
  generateStructuredDataService,
  siteConfig,
} from '@/lib/seo';

/**
 * The stack page, for the buyers who search by technology: companies leaving
 * WordPress, startups, teams that want a React / Next.js developer. Those
 * searches are national and no other page targets them, so it doesn't compete
 * with /servizi/sviluppo-web ("sviluppo siti web Padova").
 *
 * Every technology named here is one the studio uses (the user's list,
 * 2026-11-30); the examples are the case studies whose own "Tecnologie" row
 * says Next.js (MiniCar, Bella Napoli) and this site, which runs on Next.js.
 * Italian only, like the other Italian-query pages.
 */

type Props = { params: Promise<{ locale: string }> };

// Refreshed hourly, like the portfolio projects it cites.
export const revalidate = 3600;

const PATH = '/servizi/sviluppo-nextjs-react';

const BUILDS = [
  {
    title: 'Siti aziendali che si caricano subito',
    description:
      'Pagine generate sul server e ottimizzate una per una: arrivano complete a Google e si aprono in fretta anche da smartphone. Nessun tema da adattare e nessun plugin da tenere aggiornato.',
  },
  {
    title: 'E-commerce su misura',
    description:
      'Catalogo, varianti, carrello e pagamenti con Stripe, costruiti sul tuo modo di vendere invece che sui limiti di una piattaforma in abbonamento.',
  },
  {
    title: 'Web app, gestionali e aree riservate',
    description:
      'Dashboard, ruoli e permessi, flussi di approvazione, dati in tempo reale. Lo stesso stack del sito, quindi il sito può diventare un’applicazione senza ripartire da zero.',
  },
  {
    title: 'Da WordPress a codice su misura',
    description:
      'Se il sito attuale è lento, pieno di plugin o difficile da far crescere, lo riscriviamo mantenendo indirizzi e contenuti, così non perdi quello che Google conosce già.',
  },
  {
    title: 'Integrazioni con l’intelligenza artificiale',
    description:
      'Assistenti, ricerca nei documenti, automazioni e generazione di contenuti collegati ai tuoi dati, dentro l’applicazione invece che in uno strumento a parte.',
  },
  {
    title: 'Il primo prodotto di una startup',
    description:
      'Una prima versione con le funzioni essenziali, in mano agli utenti presto, su una base di codice che regge quando il prodotto cresce.',
  },
];

/** Every technology the studio works with, and what it is for. */
const STACK = [
  {
    name: 'Next.js e React',
    description:
      'La base per siti dinamici, e-commerce e web app: pagine generate sul server per velocità e SEO, interfacce interattive dove servono.',
  },
  {
    name: 'TypeScript',
    description: 'JavaScript con i tipi controllati: molti errori emergono mentre scriviamo il codice, non quando il sito è online.',
  },
  {
    name: 'Astro, HTML, CSS e JavaScript',
    description:
      'Per siti di contenuti e landing page: quando un sito non ha bisogno di un’applicazione, meno JavaScript significa pagine ancora più leggere.',
  },
  { name: 'Tailwind CSS', description: 'Interfacce coerenti e curate in ogni dettaglio, senza fogli di stile che crescono a dismisura.' },
  {
    name: 'Node.js ed Express',
    description: 'API e backend su misura: integrazioni con gestionali, CRM, servizi di spedizione e qualunque sistema esponga dati.',
  },
  {
    name: 'Python e Java',
    description:
      'Quando il progetto lo chiede: elaborazione di dati e documenti, automazioni, intelligenza artificiale, integrazione con sistemi aziendali esistenti.',
  },
  {
    name: 'Firebase, PostgreSQL e MySQL',
    description: 'Database, autenticazione e archiviazione dei file, scelti in base a quanti dati gestisci e a come li devi interrogare.',
  },
  { name: 'Stripe', description: 'Pagamenti, abbonamenti e fatture, con le carte e i metodi di pagamento che i tuoi clienti usano già.' },
];

const WHY = [
  'Pagine veloci, che contano sia per chi visita sia per il posizionamento su Google',
  'HTML completo già dal server: Google e gli assistenti AI leggono tutto il contenuto',
  'Nessun plugin di terze parti: meno punti deboli e niente aggiornamenti che rompono il sito',
  'Un solo linguaggio, TypeScript, dalla pagina al server',
  'Il sito può diventare un’applicazione senza ricominciare da capo',
  'Il codice è tuo, in un repository a tuo nome',
];

const STEPS = [
  {
    title: 'Capiamo cosa serve davvero',
    description:
      'Partiamo da cosa deve fare il progetto e per chi, non dalla tecnologia. A volte la risposta giusta è Astro o HTML puro invece di Next.js: te lo diciamo subito.',
  },
  {
    title: 'Prima il prototipo',
    description: 'Provi le schermate principali su un prototipo cliccabile e decidiamo insieme prima di scrivere il codice, quando cambiare costa poco.',
  },
  {
    title: 'Sviluppo a rilasci',
    description: 'Vedi il progetto crescere su un indirizzo di prova, una parte alla volta, e lo correggi mentre prende forma.',
  },
  {
    title: 'Online, e poi avanti',
    description: 'Messa online, controllo di velocità e indicizzazione, e se vuoi manutenzione e nuove funzioni nel tempo.',
  },
];

const FAQS = [
  {
    question: 'Next.js serve anche per un sito piccolo?',
    answer:
      'Non sempre. Se il sito è fatto soprattutto di contenuti, spesso Astro o HTML, CSS e JavaScript sono la scelta più semplice e leggera. Next.js conviene quando servono parti dinamiche: area clienti, e-commerce, prenotazioni, dati che cambiano, o un sito che dovrà crescere. Scegliamo lo strumento in base al progetto.',
  },
  {
    question: 'Posso aggiornare i contenuti da solo?',
    answer:
      'Sì. Il sito ha un’area di amministrazione per cambiare testi, foto, articoli e lavori senza toccare il codice. È lo stesso modo in cui gestiamo questo sito, che è fatto con Next.js.',
  },
  {
    question: 'Chi possiede il codice?',
    answer:
      'Tu. Il codice sta in un repository a tuo nome e l’hosting è intestato a te. Non ci sono licenze né vincoli tecnici: se un giorno vuoi cambiare fornitore, puoi farlo.',
  },
  {
    question: 'Potete lavorare su un progetto Next.js o React esistente?',
    answer:
      'Sì. Prima facciamo una verifica del codice per capire com’è costruito e in che stato è, poi ti proponiamo come intervenire: correzioni, nuove funzioni, prestazioni o manutenzione continuativa.',
  },
  {
    question: 'Quanto costa sviluppare con Next.js?',
    answer:
      'Dipende da cosa costruiamo, non dalla tecnologia: numero di pagine, funzioni, integrazioni e contenuti. Nella guida «Quanto costa un sito web» spieghiamo cosa fa variare il prezzo; per una stima sul tuo progetto basta una call gratuita.',
  },
  {
    question: 'Lavorate solo a Padova?',
    answer:
      'Lo studio è a Padova, ma questo tipo di progetto si fa quasi tutto da remoto, con call e un indirizzo di prova sempre aggiornato. Lavoriamo con clienti in tutta Italia e all’estero.',
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'it') return {};

  return buildSEOMetadata({
    title: 'Sviluppo Next.js e React: siti e web app su misura',
    description:
      'Sviluppo con Next.js, React e TypeScript: siti, e-commerce, web app e gestionali su misura, veloci e con codice di tua proprietà. Da Padova, in tutta Italia.',
    keywords: [
      'sviluppo Next.js',
      'sviluppatore Next.js',
      'agenzia Next.js',
      'sviluppo React',
      'sviluppatore React',
      'sviluppo web app React',
      'sito in Next.js',
      'migrazione da WordPress a Next.js',
      'sviluppo Astro',
      'sviluppo Node.js',
    ],
    url: `${siteConfig.url}/it${PATH}`,
    locale: 'it',
    defaultLocaleOnly: true,
  });
}

export default async function SviluppoNextjsPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== 'it') notFound();
  setRequestLocale('it');

  const pageUrl = `${siteConfig.url}/it${PATH}`;
  const jsonLd = [
    generateStructuredDataBreadcrumbList([
      { name: 'Home', url: `${siteConfig.url}/it` },
      { name: 'Servizi', url: `${siteConfig.url}/it/servizi` },
      { name: 'Sviluppo Next.js e React', url: pageUrl },
    ]),
    generateStructuredDataService(
      'Sviluppo Next.js e React',
      'Siti, e-commerce, web app e gestionali su misura sviluppati con Next.js, React e TypeScript, con backend in Node.js, Express, Python o Java.',
      pageUrl,
      'it',
    ),
  ];

  const content: ServicePageContent = {
    slug: 'sviluppo-nextjs-react',
    title: 'Sviluppo Next.js e React: siti e web app veloci, scritti su misura.',
    lead:
      'Costruiamo siti, e-commerce, web app e gestionali con Next.js, React e TypeScript, e scegliamo il resto dello stack in base al progetto: Astro per i siti di contenuti, Node.js, Express, Python o Java per il backend. Niente template né plugin: codice tuo, pronto a crescere.',
    notes: ['Il codice è tuo', 'Questo sito è fatto con Next.js', 'Risposta in 24h'],
    quoteLabel: 'Parliamo del tuo progetto',
    quoteMessage: 'Vorrei sviluppare un progetto con Next.js / React.',
    secondary: { label: 'Dall’idea al progetto', href: '/dall-idea-al-progetto' },
    panel: [
      'Siti, e-commerce e web app',
      'Next.js, React e TypeScript',
      'Backend in Node.js, Python o Java',
      'Veloce e leggibile da Google',
      'Nessun plugin, nessun template',
      'Codice e dati tuoi',
    ],
    featuresTitle: 'Cosa costruiamo',
    features: BUILDS,
    sections: [
      {
        kind: 'pairs',
        title: 'Lo stack, scelto progetto per progetto',
        lead: 'Le tecnologie con cui lavoriamo ogni giorno, e a cosa servono. Non tutte entrano in ogni progetto: usiamo solo quelle che servono.',
        items: STACK,
      },
      {
        kind: 'checklist',
        title: 'Perché conviene rispetto a un template',
        items: WHY,
        more: { label: 'WordPress o codice su misura? Il confronto sul blog', href: '/blog/sito-in-wordpress-o-coding-su-misura-perch-la-scelta-del-framework-definisce-il-futuro-del-tuo-business' },
      },
      { kind: 'steps', title: 'Come lavoriamo', items: STEPS },
      { kind: 'node', node: <FaqSection title="Domande frequenti" faqs={FAQS} id="faq-sviluppo-nextjs" /> },
    ],
    closing: {
      title: ['Hai un progetto', 'da costruire bene?'],
      lead: 'Raccontaci cosa deve fare e per chi. Ti diciamo con quale stack lo faremmo, e perché.',
    },
  };

  const proof = await getServiceProof('sviluppo-nextjs-react');

  return (
    <>
      <StructuredDataServer data={jsonLd} id="sviluppo-nextjs-react" />
      {/* Server-rendered; only the quote form needs translations in the browser. */}
      <ClientMessages locale="it" namespaces={['quoteDialog', 'serverActions']}>
        <ServicePage content={content} proof={proof} locale="it" />
      </ClientMessages>
    </>
  );
}
