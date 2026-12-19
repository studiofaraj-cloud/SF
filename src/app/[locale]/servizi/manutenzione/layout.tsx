import { Metadata } from 'next';
import { generateMetadata as generateSEOMetadata, generateStructuredDataService, generateStructuredDataBreadcrumbList, siteConfig } from '@/lib/seo';
import { StructuredDataServer } from '@/components/seo/structured-data-server';
import { setRequestLocale } from 'next-intl/server';
import { ClientMessages } from '@/components/i18n/client-messages';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const currentLocale = locale as 'it' | 'en';

  const seoContent = {
    it: {
      title: 'Manutenzione siti web e assistenza tecnica a Padova',
      description: 'Assistenza per siti aziendali ed e-commerce a Padova e in Veneto. Aggiornamenti, backup e controlli su moduli e ordini. Richiedi una valutazione del sito.',
      keywords: [
        'manutenzione siti web',
        'supporto web',
        'aggiornamenti sito',
        'backup sito web',
        'sicurezza web',
        'manutenzione Veneto',
      ],
    },
    en: {
      title: 'Website Maintenance in Padova, Italy',
      description: 'Website maintenance in Padova, Italy: updates, backups, security and performance tuning. Ongoing support for businesses across the Veneto region.',
      keywords: [
        'website maintenance',
        'web support',
        'website updates',
        'website backup',
        'web security',
        'maintenance Veneto',
      ],
    },
  };

  const content = seoContent[currentLocale] || seoContent.it;
  const baseUrl = `${siteConfig.url}/${currentLocale}/servizi/manutenzione`;
  const alternateUrls = {
    it: baseUrl.replace(`/${currentLocale}/`, '/it/'),
    en: baseUrl.replace(`/${currentLocale}/`, '/en/'),
  };

  return generateSEOMetadata({
    title: content.title,
    description: content.description,
    keywords: content.keywords,
    url: baseUrl,
    locale: currentLocale,
    alternateUrls,
  });
}

export default async function ManutenzioneLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const currentLocale = (locale === 'it' || locale === 'en') ? locale : 'it';

  setRequestLocale(currentLocale);

  const serviceData = generateStructuredDataService(
    currentLocale === 'it' ? 'Manutenzione' : 'Maintenance',
    currentLocale === 'it'
      ? 'Servizi di manutenzione e supporto per siti web. Aggiornamenti, backup, sicurezza e ottimizzazione delle performance. Supporto continuo per il tuo sito.'
      : 'Website maintenance and support services. Updates, backups, security and performance optimization. Continuous support for your website.',
    `${siteConfig.url}/${currentLocale}/servizi/manutenzione`,
    currentLocale
  );

  const breadcrumbData = generateStructuredDataBreadcrumbList([
    { name: currentLocale === 'it' ? 'Home' : 'Home', url: `${siteConfig.url}/${currentLocale}` },
    { name: currentLocale === 'it' ? 'Servizi' : 'Services', url: `${siteConfig.url}/${currentLocale}/servizi` },
    { name: currentLocale === 'it' ? 'Manutenzione' : 'Maintenance', url: `${siteConfig.url}/${currentLocale}/servizi/manutenzione` },
  ]);

  return (
    <>
      <StructuredDataServer data={[serviceData, breadcrumbData]} />
      {/* The page is server-rendered; only the quote form needs translations in the browser. */}
      <ClientMessages locale={currentLocale} namespaces={['quoteDialog', 'serverActions']}>
        {children}
      </ClientMessages>
    </>
  );
}
