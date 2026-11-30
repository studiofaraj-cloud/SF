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
      title: 'Web Designer a Padova: Design di Siti e UI/UX',
      description: 'Web designer a Padova: design di siti web e interfacce UI/UX chiare, progettate per portare contatti su desktop e mobile. Per aziende e professionisti del Veneto.',
      keywords: [
        'design UI/UX',
        'user experience',
        'user interface',
        'design web',
        'UX design',
        'UI design Veneto',
      ],
    },
    en: {
      title: 'Web Design and UI/UX in Padova, Italy',
      description: 'Web design and UI/UX in Padova, Italy: clear interfaces and websites designed to convert on desktop and mobile. For businesses across the Veneto region.',
      keywords: [
        'UI/UX design',
        'user experience',
        'user interface',
        'web design',
        'UX design',
        'UI design Veneto',
      ],
    },
  };

  const content = seoContent[currentLocale] || seoContent.it;
  const baseUrl = `${siteConfig.url}/${currentLocale}/servizi/design-ui-ux`;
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

export default async function DesignUIUXLayout({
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
    currentLocale === 'it' ? 'Web design e UI/UX' : 'Web and UI/UX design',
    currentLocale === 'it'
      ? 'Web design e UI/UX a Padova per siti web e applicazioni: interfacce chiare, progettate su prototipo prima dello sviluppo, per portare contatti su desktop e mobile.'
      : 'Modern and user-friendly UI/UX design for websites and applications. We create intuitive interfaces that improve user experience and increase conversions.',
    `${siteConfig.url}/${currentLocale}/servizi/design-ui-ux`,
    currentLocale
  );

  const breadcrumbData = generateStructuredDataBreadcrumbList([
    { name: currentLocale === 'it' ? 'Home' : 'Home', url: `${siteConfig.url}/${currentLocale}` },
    { name: currentLocale === 'it' ? 'Servizi' : 'Services', url: `${siteConfig.url}/${currentLocale}/servizi` },
    { name: currentLocale === 'it' ? 'Web design e UI/UX' : 'Web and UI/UX design', url: `${siteConfig.url}/${currentLocale}/servizi/design-ui-ux` },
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
