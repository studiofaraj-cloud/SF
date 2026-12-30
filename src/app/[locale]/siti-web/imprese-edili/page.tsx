import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { StructuredDataServer } from '@/components/seo/structured-data-server';
import { EdiliLanding } from '@/components/site/web-landing/edili-landing';
import {
  generateMetadata as buildSEOMetadata,
  generateStructuredDataBreadcrumbList,
  generateStructuredDataService,
  siteConfig,
} from '@/lib/seo';

/**
 * Owns "siti web per imprese edili" and its variants. "Impresa di
 * costruzioni" belongs to /siti-web/imprese-di-costruzioni: keep it out of
 * this page's title and headings, or the two compete.
 */

type Props = { params: Promise<{ locale: string }> };

const PAGE_URL = `${siteConfig.url}/it/siti-web/imprese-edili`;
const DESCRIPTION =
  'Siti web per imprese edili: cantieri, certificazioni e richieste di sopralluogo in un sito su misura. Guarda i siti realizzati e chiedi un preventivo gratuito.';

const FAQS = [
  {
    question: 'Quanto costa un sito web per un’impresa edile?',
    answer:
      'Dipende da quante pagine servono, da quanti cantieri vuoi pubblicare e se vuoi aggiornarlo da solo. Il preventivo è gratuito e diviso per voci, con le spese annuali come dominio e hosting separate dal resto.',
  },
  {
    question: 'In quanto tempo è online?',
    answer:
      'In genere servono 2–4 settimane per un sito vetrina di 5–8 pagine e 4–8 settimane se c’è un’area riservata. I tempi dipendono dalle funzioni e da quando sono pronti testi e foto.',
  },
  {
    question: 'Ho poche foto dei cantieri. Bastano?',
    answer:
      'Si parte da quelle che hai, anche scattate col telefono. Ti diamo una lista breve di cosa fotografare nei prossimi lavori: stato iniziale, fasi, opera finita e dettagli.',
  },
  {
    question: 'Posso pubblicare i lavori fatti in subappalto?',
    answer:
      'Controlla prima il contratto: alcuni committenti vietano di usare il loro nome o le immagini del cantiere. In quel caso si può chiedere il permesso, oppure descrivere il tipo di opera e il tuo ruolo senza citare il committente.',
  },
  {
    question: 'Il sito aiuta con le gare d’appalto?',
    answer:
      'Non sostituisce la documentazione di gara e nessun sito fa vincere un appalto. È utile prima, quando qualcuno cerca il nome dell’impresa e trova lavori conclusi e certificazioni facili da controllare.',
  },
  {
    question: 'Lavoro con il passaparola. Il sito mi serve?',
    answer:
      'Chi riceve il tuo nome da un conoscente può cercarti online prima di telefonare. Il sito gli conferma chi sei e cosa hai già fatto, e può farti trovare anche da chi non conosce nessuno dei tuoi clienti.',
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'it') return {};

  return buildSEOMetadata({
    title: 'Realizzazione siti web per imprese edili',
    description: DESCRIPTION,
    keywords: [
      'siti web per imprese edili',
      'sito web per impresa edile',
      'sito internet impresa edile',
      'realizzazione siti web imprese edili',
      'sito web ditta edile',
    ],
    url: PAGE_URL,
    locale: 'it',
    defaultLocaleOnly: true,
  });
}

export default async function ImpreseEdiliPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== 'it') notFound();
  setRequestLocale('it');

  return (
    <>
      <StructuredDataServer
        id="imprese-edili"
        data={[
          generateStructuredDataBreadcrumbList([
            { name: 'Home', url: `${siteConfig.url}/it` },
            { name: 'Siti web per l’edilizia', url: `${siteConfig.url}/it/siti-web/edilizia` },
            { name: 'Imprese edili', url: PAGE_URL },
          ]),
          generateStructuredDataService('Realizzazione siti web per imprese edili', DESCRIPTION, PAGE_URL, 'it'),
        ]}
      />
      <EdiliLanding title="Siti web per imprese edili" faqs={FAQS} />
    </>
  );
}
