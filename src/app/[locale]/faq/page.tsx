import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Button } from '@/components/ui/button';
import { StructuredDataServer } from '@/components/seo/structured-data-server';
import { generateMetadata as generateSEOMetadata, siteConfig, generateStructuredDataFAQPage, generateStructuredDataPageBreadcrumb } from '@/lib/seo';
import { getLocalizedPath } from '@/lib/i18n-helpers';
import { FaqAccordion, type FaqItem, type FaqCategoryKey } from '@/components/site/faq-accordion';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const currentLocale = locale as 'it' | 'en';

  const seoContent = {
    it: {
      title: 'Siti web su misura a Padova: domande frequenti',
      description: 'Quanto tempo serve per un sito, cosa incide sul preventivo e chi possiede il codice? Le risposte di Studio Faraj con esempi di siti realizzati.',
      keywords: ['FAQ', 'domande frequenti', 'sviluppo web FAQ', 'e-commerce domande', 'preventivo sito web', 'tempi sviluppo'],
    },
    en: {
      title: 'FAQ - Frequently Asked Questions',
      description: 'Find answers to the most frequently asked questions about web development, e-commerce, UI/UX design, SEO and digital services. Studio Faraj answers your questions.',
      keywords: ['FAQ', 'frequently asked questions', 'web development FAQ', 'e-commerce questions', 'website quote', 'development timeline'],
    },
  };

  const content = seoContent[currentLocale] || seoContent.it;
  const baseUrl = `${siteConfig.url}/${currentLocale}/faq`;
  const alternateUrls = {
    it: `${siteConfig.url}/it/faq`,
    en: `${siteConfig.url}/en/faq`,
  };

  return generateSEOMetadata({
    ...content,
    url: baseUrl,
    locale: currentLocale,
    alternateUrls,
  });
}

// Keep the full-page answers independent of the homepage translations.
const italianFaqs: FaqItem[] = [
  {
    id: 'services', category: 'services',
    question: 'Chi segue il mio progetto in Studio Faraj?',
    answer: 'Parli direttamente con Hussein Faraj, sviluppatore e fondatore di Studio Faraj. Dal 2020 realizziamo a Padova siti web, e-commerce e gestionali su misura. Possiamo incontrarci in studio in via Ludovico Ariosto 42 oppure lavorare a distanza.',
    link: { href: '/it/chi-siamo', label: 'Conosci lo studio' },
  },
  {
    id: 'cost', category: 'pricing',
    question: 'Quanto costa realizzare un sito web?',
    answer: 'Prepariamo un preventivo gratuito in base alle funzioni che ti servono. Per esempio, pubblicare le foto dei cantieri ha un costo diverso da creare un’area in cui il tuo team carica i lavori, aggiorna le schede e gestisce le richieste di preventivo. Per confrontare due offerte, separa il costo di sviluppo dalle spese ricorrenti per dominio, hosting e manutenzione.',
    link: { href: '/it/quanto-costa-un-sito-web', label: 'Confronta le voci di costo' },
  },
  {
    id: 'timeline', category: 'process',
    question: 'Quanto tempo ci vuole per creare un sito?',
    answer: 'In Studio Faraj stimiamo 2–4 settimane per un sito vetrina di 5–8 pagine, 4–8 settimane per un sito aziendale con area amministrativa e 8–14 settimane per un e-commerce su misura. I tempi dipendono anche da quando sono pronti testi, foto e dati dei prodotti.',
    link: { href: '/it/inizia', label: 'Cosa preparare prima di iniziare' },
  },
  {
    id: 'ownership', category: 'process',
    question: 'Se cambio fornitore, posso portare con me il sito?',
    answer: 'Sì. Con Studio Faraj il codice sorgente, il dominio e i contenuti restano tuoi. Prima del passaggio verifica con il nuovo fornitore dove ospitare il sito, come trasferire i dati e quali servizi esterni dovrai mantenere attivi.',
  },
  {
    id: 'examples', category: 'services',
    question: 'Quando basta un sito vetrina e quando serve un’area amministrativa?',
    answer: 'Un sito vetrina può bastare se presenti servizi che cambiano poco, come pittura e gessatura per Colosimo Peinture a Ginevra. Se aggiorni spesso i lavori o ricevi richieste online, valuta un’area amministrativa. Per GS Costruzioni & Ristrutturazioni a Monte Carasso, in Ticino, abbiamo realizzato un sito multilingue con area amministrativa e richieste di preventivo online.',
    link: { href: '/it/siti-web/imprese-di-costruzioni', label: 'Confronta i due progetti' },
  },
  {
    id: 'existing', category: 'process',
    question: 'Se il mio sito non riceve visite da Google devo rifarlo?',
    answer: 'Prima controlla in Google Search Console se Google ha indicizzato le pagine dei servizi. Se compaiono nei risultati ma ricevono pochi clic, confronta le ricerche degli utenti con il titolo e il contenuto di ogni pagina. Se invece arrivano visite ma poche richieste, prova a inviare il modulo dal telefono.',
    link: { href: '/it/blog/perche-il-mio-sito-non-riceve-traffico-da-google', label: 'Segui i controlli in Search Console' },
  },
  {
    id: 'ai', category: 'services',
    question: 'Posso usare l’intelligenza artificiale per gestire le richieste di preventivo?',
    answer: 'Sì. Per esempio, un assistente può leggere le email, distinguere il tipo di intervento e segnalare se mancano le misure o il luogo dei lavori. Puoi lasciare al tuo team la verifica dei dati e la decisione sul prezzo.',
    link: { href: '/it/servizi/ai-automazione', label: 'Valuta cosa automatizzare' },
  },
  {
    id: 'support', category: 'support',
    question: 'Offrite supporto dopo il lancio del sito?',
    answer: 'Sì. Puoi affidare a Studio Faraj gli aggiornamenti, i backup e il monitoraggio del sito. Prima di scegliere il piano, chiarisci anche chi interviene se il modulo contatti smette di inviare le richieste.',
    link: { href: '/it/servizi/manutenzione', label: 'Vedi i piani di manutenzione' },
  },
];

const CATEGORY_BY_KEY: Record<string, FaqCategoryKey> = {
  services: 'services',
  ai:       'services',
  cost:     'pricing',
  timeline: 'process',
  existing: 'process',
  support:  'support',
};

const QUESTION_KEYS = ['services', 'cost', 'timeline', 'support', 'ai', 'existing'] as const;

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const currentLocale = localeParam as 'it' | 'en';

  setRequestLocale(currentLocale);

  const t = await getTranslations('faq');
  const tQuestions = await getTranslations('faq.questions');
  const tCategories = await getTranslations('faq.categories');
  const tStill = await getTranslations('faq.stillHaveQuestions');

  const faqs: FaqItem[] = currentLocale === 'it' ? [...italianFaqs, {
    id: 'veneto',
    category: 'services',
    question: tQuestions('veneto.question'),
    answer: tQuestions('veneto.answer'),
    link: { href: '/it/servizi/sviluppo-web', label: 'Come sviluppiamo i siti su misura' },
  }] : QUESTION_KEYS.map((key) => ({
    id: key,
    category: CATEGORY_BY_KEY[key],
    question: tQuestions(`${key}.question`),
    answer: tQuestions(`${key}.answer`),
  }));

  // Plain {q,a} pairs for FAQ schema.org structured data
  const faqStructuredData = generateStructuredDataFAQPage(
    faqs.map((f) => ({ question: f.question, answer: f.answer }))
  );

  return (
    <div className="bg-background text-foreground">
      <StructuredDataServer
        data={[
          faqStructuredData,
          generateStructuredDataPageBreadcrumb(currentLocale, {
            name: 'FAQ',
            path: '/faq',
          }),
        ]}
      />

      {/* ============================================
          HERO — gradient + blur orbs + headline
          ============================================ */}
      <section className="relative pt-28 sm:pt-32 md:pt-36 pb-12 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/40 via-background to-background pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-0 w-72 md:w-[500px] h-72 md:h-[500px] bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-64 md:w-[400px] h-64 md:h-[400px] bg-primary/8 rounded-full blur-[100px]" />
        </div>

        <div className="container relative z-10 px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase mb-4">
              {t('badge')}
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-5">
              <span className="text-foreground">{t('title')} </span>
              <span className="text-primary">{t('titleHighlight')}</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          FAQ LIST — search + category filter + accordion
          ============================================ */}
      <section className="relative pb-20 md:pb-28">
        <div className="container px-4 md:px-8">
          <FaqAccordion
            faqs={faqs}
            labels={{
              searchPlaceholder: t('searchPlaceholder'),
              categoryAll: t('categoryAll'),
              categories: {
                services: tCategories('services'),
                pricing:  tCategories('pricing'),
                process:  tCategories('process'),
                support:  tCategories('support'),
              },
              noResults: t('noResults'),
              noResultsDesc: t('noResultsDesc'),
            }}
          />
        </div>
      </section>

      {/* ============================================
          STILL HAVE QUESTIONS — bottom CTA
          ============================================ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 to-background pointer-events-none" />
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-72 max-w-3xl mx-auto bg-primary/8 rounded-full blur-[120px] pointer-events-none" />

        <div className="container relative z-10 px-4 md:px-8">
          <div className="max-w-2xl mx-auto text-center rounded-3xl border border-border/60 bg-card/70 backdrop-blur-sm px-6 md:px-10 py-10 md:py-12 shadow-xl shadow-primary/5">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 ring-1 ring-primary/20 mb-5">
              <MessageCircle className="w-6 h-6 text-primary" />
            </div>
            <p className="text-xs font-semibold tracking-widest text-primary uppercase mb-3">
              {tStill('badge')}
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-4">
              <span className="text-foreground">{tStill('title')} </span>{' '}
              <span className="text-primary">{tStill('titleHighlight')}</span>
            </h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-7 max-w-md mx-auto">
              {tStill('subtitle')}
            </p>
            <Button size="lg" asChild className="group w-full sm:w-auto px-8">
              <Link href={getLocalizedPath('/contatti', currentLocale)} title={tStill('cta')}>
                {tStill('cta')}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
