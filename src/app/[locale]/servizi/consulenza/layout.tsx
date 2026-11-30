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
      title: 'Consulente Informatico e Consulenza IT a Padova',
      description: 'Consulenza informatica e IT a Padova: analisi, strategia e scelte tecnologiche per i progetti web, software e cloud di aziende e professionisti del Veneto.',
      keywords: [
        'consulenza strategica digitale PMI Veneto',
        'consulenza digitale',
        'consulenza web',
        'strategia digitale',
        'consulenza IT',
        'pianificazione web',
        'consulenza Veneto',
      ],
    },
    en: {
      title: 'IT and Digital Consulting in Padova, Italy',
      description: 'IT and digital consulting in Padova, Italy: analysis, strategy and planning for web and software projects, for businesses across the Veneto region.',
      keywords: [
        'consulenza strategica digitale PMI Veneto',
        'digital consulting',
        'web consulting',
        'digital strategy',
        'IT consulting',
        'web planning',
        'consulting Veneto',
      ],
    },
  };

  const content = seoContent[currentLocale] || seoContent.it;
  const baseUrl = `${siteConfig.url}/${currentLocale}/servizi/consulenza`;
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

export default async function ConsulenzaLayout({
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
    currentLocale === 'it' ? 'Consulenza informatica' : 'IT consulting',
    currentLocale === 'it'
      ? 'Consulenza informatica a Padova per aziende e professionisti: audit tecnologico, scelta delle tecnologie, revisione di preventivi e roadmap con priorità, costi e tempi.'
      : 'Digital consulting for companies and professionals. Analysis, strategy and planning for successful web projects.',
    `${siteConfig.url}/${currentLocale}/servizi/consulenza`,
    currentLocale
  );

  const breadcrumbData = generateStructuredDataBreadcrumbList([
    { name: currentLocale === 'it' ? 'Home' : 'Home', url: `${siteConfig.url}/${currentLocale}` },
    { name: currentLocale === 'it' ? 'Servizi' : 'Services', url: `${siteConfig.url}/${currentLocale}/servizi` },
    { name: currentLocale === 'it' ? 'Consulenza informatica' : 'IT consulting', url: `${siteConfig.url}/${currentLocale}/servizi/consulenza` },
  ]);

  return (
    <>
      <StructuredDataServer data={[serviceData, breadcrumbData]} />
      {/* The page is server-rendered; only the quote form needs translations in the browser. */}
      <ClientMessages locale={currentLocale} namespaces={['quoteDialog', 'serverActions', 'bookingDialog']}>
        {children}
      </ClientMessages>
    </>
  );
}
