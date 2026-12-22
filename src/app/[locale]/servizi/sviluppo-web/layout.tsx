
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
      title: 'Realizzazione siti web a Padova',
      description: 'Studio Faraj crea siti web su misura a Padova. Per un sito vetrina di 5–8 pagine considera 2–4 settimane. Il codice è tuo. Chiedi un preventivo gratuito.',
      keywords: [
        'realizzazione siti web Padova',
        'sviluppatore React Next.js Padova',
        'sito web personalizzato senza template Veneto',
        'sviluppo web',
        'siti web personalizzati',
        'sviluppo web Padova',
        'creazione siti web Padova',
        'web development',
        'siti responsive',
      ],
    },
    en: {
      title: 'Website Development in Padova, Italy',
      description: 'Custom websites and web apps built in Padova, Italy: hand-written code, fast and fully yours. Clear timelines, clients across Veneto and Europe, free quote.',
      keywords: [
        'realizzazione siti web Veneto',
        'sviluppatore React Next.js Padova',
        'sito web personalizzato senza template Veneto',
        'web development',
        'custom websites',
        'web development Padova',
        'website creation',
        'web development',
        'responsive websites',
      ],
    },
  };
  
  const content = seoContent[currentLocale] || seoContent.it;
  const baseUrl = `${siteConfig.url}/${currentLocale}/servizi/sviluppo-web`;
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

export default async function SviluppoWebLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const currentLocale = (locale === 'it' || locale === 'en') ? locale : 'it';
  
  // Enable static rendering by setting the request locale
  setRequestLocale(currentLocale);
  
  const serviceData = generateStructuredDataService(
    currentLocale === 'it' ? 'Realizzazione siti web a Padova' : 'Web Development',
    currentLocale === 'it'
      ? 'Creazione di siti vetrina, cataloghi e siti aziendali con area amministrativa a Padova, con codice di proprietà del cliente, moduli di preventivo e SEO tecnica.'
      : 'Professional and customized web development in Padova, Veneto. We create modern, responsive and high-performance websites with the most advanced technologies.',
    `${siteConfig.url}/${currentLocale}/servizi/sviluppo-web`,
    currentLocale
  );

  const breadcrumbData = generateStructuredDataBreadcrumbList([
    { name: currentLocale === 'it' ? 'Home' : 'Home', url: `${siteConfig.url}/${currentLocale}` },
    { name: currentLocale === 'it' ? 'Servizi' : 'Services', url: `${siteConfig.url}/${currentLocale}/servizi` },
    { name: currentLocale === 'it' ? 'Sviluppo Web' : 'Web Development', url: `${siteConfig.url}/${currentLocale}/servizi/sviluppo-web` },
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
