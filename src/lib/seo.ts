import { Metadata } from 'next';
import type { Locale } from '@/i18n/config';

export const siteConfig = {
  name: 'Studio Faraj',
  url: 'https://studiofaraj.it',
  // Share image; regenerate with scripts/generate-og-image.mjs (the English one has English copy).
  ogImage: 'https://studiofaraj.it/assets/og-studio-faraj.jpg',
  ogImageEn: 'https://studiofaraj.it/assets/og-studio-faraj-en.jpg',
  twitterHandle: '@studiofaraj',
  type: 'website',
};

// Locale-specific SEO configurations
export const seoConfig: Record<Locale, {
  description: string;
  locale: string;
  defaultTitle: string;
  defaultKeywords: string[];
}> = {
  it: {
    description: 'Agenzia web a Padova: siti, e-commerce e gestionali scritti su misura, poi SEO, hosting e manutenzione. Clienti in Veneto, in Italia e all’estero.',
    locale: 'it_IT',
    defaultTitle: 'Agenzia Web a Padova | Studio Faraj',
    defaultKeywords: [
      // City + provincia
      'agenzia web Padova',
      'sviluppo siti web Padova',
      'web designer Padova',
      'sviluppatore full-stack Padova',
      // Veneto
      'web agency Veneto',
      'sviluppo web Verona',
      'sviluppo web Venezia',
      'sviluppo web Treviso',
      'sviluppo web Vicenza',
      // Nazionale
      'agenzia web Italia',
      'sviluppo web Italia',
      'siti web professionali Italia',
      // Europa
      'web agency Europa',
      'sviluppo web Europa',
      // Servizi
      'siti web personalizzati',
      'e-commerce su misura',
      'SEO Padova Veneto',
      'consulenza digitale PMI',
      'AI e automazione',
    ],
  },
  en: {
    description: 'Web agency in Padova, Italy: websites, e-commerce and business software written to measure, then SEO, hosting and maintenance. Clients in Italy and abroad.',
    locale: 'en_US',
    defaultTitle: 'Web Agency in Padova, Italy | Studio Faraj',
    defaultKeywords: [
      // City + region
      'web agency Padova',
      'web development Padova',
      'web agency Veneto',
      // Country
      'web agency Italy',
      'custom web development Italy',
      'full-stack development Italy',
      // Europe
      'European web development',
      'bespoke websites Europe',
      'web agency Europe',
      // Services
      'custom websites',
      'custom e-commerce Italy',
      'SEO Italy',
      'AI automation Italy',
      'managed hosting',
      'UI/UX design',
    ],
  },
};

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  images?: string[];
  url?: string;
  locale?: Locale;
  alternateUrls?: Record<Locale, string>;
  /**
   * Set for content that exists in ONE language but is reachable under both
   * locale prefixes — blog posts and projects, whose text comes from a single
   * set of Firestore fields with no per-locale variant. /en/{slug} serves the
   * exact same Italian document as /it/{slug}.
   *
   * When true, both URLs canonicalise to the default-locale one and no hreflang
   * pair is emitted. Cross-language canonical is normally wrong, but these pages
   * are not translations of each other — they are literally the same document at
   * two URLs, which is exactly what canonical is for. Claiming an hreflang pair
   * here tells Google a translation exists when it doesn't.
   */
  defaultLocaleOnly?: boolean;
  type?: 'website' | 'article' | 'profile';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  noindex?: boolean;
  nofollow?: boolean;
}

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

/**
 * "Title | Studio Faraj" — unless the title already names the studio, or the
 * suffix would push it past what a results page shows (~60 characters): a
 * long post title then stands alone rather than ending in a cut-off brand.
 */
export function brandedTitle(title: string): string {
  const clean = title.replace(/\s+/g, ' ').trim();
  if (clean.toLowerCase().includes(siteConfig.name.toLowerCase())) return clean;
  const branded = `${clean} | ${siteConfig.name}`;
  return branded.length <= TITLE_MAX ? branded : clean;
}

/**
 * Descriptions over 160 characters are shortened at the end of a sentence
 * when one ends late enough, otherwise at a word, with an ellipsis — never
 * mid-word.
 */
export function fitDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= DESCRIPTION_MAX) return clean;
  const head = clean.slice(0, DESCRIPTION_MAX);
  const sentence = Math.max(head.lastIndexOf('. '), head.lastIndexOf('? '), head.lastIndexOf('! '));
  if (sentence >= 140) return head.slice(0, sentence + 1);
  const word = clean.slice(0, DESCRIPTION_MAX - 1).lastIndexOf(' ');
  return `${clean.slice(0, word).replace(/[\s,;:–—-]+$/, '')}…`;
}

export function generateMetadata({
  title,
  description,
  keywords,
  image,
  images,
  url,
  locale = 'it',
  alternateUrls,
  defaultLocaleOnly = false,
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  noindex = false,
  nofollow = false,
}: SEOProps): Metadata {
  const config = seoConfig[locale];
  
  const fullTitle = title ? brandedTitle(title) : config.defaultTitle;
  const fullDescription = description ? fitDescription(description) : config.description;
  
  const ogImage = image || (locale === 'en' ? siteConfig.ogImageEn : siteConfig.ogImage);
  const allImages = images && images.length > 0
    ? [ogImage, ...images].filter(Boolean).slice(0, 10) // Limit to 10 images for OG
    : [ogImage];

  // Normalize: no trailing slashes, no query strings on canonical
  const stripTrailing = (u: string) => u.replace(/\/+$/, '');
  const canonicalUrl = stripTrailing(url || `${siteConfig.url}/${locale}`);

  // hreflang URLs. Language only (`it`, `en`), as in the sitemaps: the Italian
  // pages serve Italy and Ticino alike, the English ones aren't for one country.
  let itHref: string;
  let enHref: string;
  if (alternateUrls) {
    itHref = stripTrailing(alternateUrls.it);
    enHref = stripTrailing(alternateUrls.en);
  } else {
    const pathAfterLocale = canonicalUrl
      .replace(siteConfig.url, '')
      .replace(new RegExp(`^/${locale}`), '');
    itHref = stripTrailing(`${siteConfig.url}/it${pathAfterLocale}`);
    enHref = stripTrailing(`${siteConfig.url}/en${pathAfterLocale}`);
  }

  // Single-language content: collapse both locale URLs onto the default-locale
  // one and emit no hreflang, rather than advertising a translation that does
  // not exist. See `defaultLocaleOnly` in SEOProps.
  // og:url follows the canonical — a share of the /en URL should resolve to the
  // same page Google indexes, not to the duplicate we point away from.
  const resolvedCanonical = defaultLocaleOnly ? itHref : canonicalUrl;

  const alternates: Metadata['alternates'] = defaultLocaleOnly
    ? { canonical: itHref }
    : {
        canonical: canonicalUrl,
        languages: {
          it: itHref,
          en: enHref,
          'x-default': itHref,
        },
      };
  
  const metadata: Metadata = {
    title: fullTitle,
    description: fullDescription,
    keywords: keywords?.length ? keywords.join(', ') : config.defaultKeywords.join(', '),
    authors: author ? [{ name: author }] : undefined,
    creator: siteConfig.name,
    publisher: siteConfig.name,
    robots: {
      index: !noindex,
      follow: !nofollow,
      googleBot: {
        index: !noindex,
        follow: !nofollow,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: type === 'article' ? 'article' : 'website',
      locale: config.locale,
      url: resolvedCanonical,
      title: fullTitle,
      description: fullDescription,
      siteName: siteConfig.name,
      images: allImages.map(img => ({
        url: img,
        width: 1200,
        height: 630,
        alt: fullTitle,
      })),
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(author && { authors: [author] }),
      ...(type === 'article' && {
        section: locale === 'it' ? 'Blog' : 'Blog',
        tags: keywords,
      }),
      // Add alternate locales for OpenGraph
      ...(alternateUrls && {
        alternateLocale: Object.keys(alternateUrls).map(loc => seoConfig[loc as Locale].locale),
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      images: allImages.slice(0, 1), // Twitter only uses first image
      creator: siteConfig.twitterHandle,
    },
    alternates,
    metadataBase: new URL(siteConfig.url),
  };

  return metadata;
}

export function generateStructuredDataWebSite(locale: Locale = 'it') {
  const baseUrl = `${siteConfig.url}/${locale}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: baseUrl,
    inLanguage: locale === 'it' ? 'it' : 'en',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
    alternateName: locale === 'it' ? 'Studio Faraj Web Development' : 'Studio Faraj Sviluppo Web',
  };
}

/** Real, measured review aggregate. Never synthesise one. */
export interface AggregateRatingInput {
  ratingValue: number;
  reviewCount: number;
}

/**
 * Combined LocalBusiness + ProfessionalService schema for the homepage.
 * Schema.org allows multi-type via array; this merges what was previously two
 * separate JSON-LD blocks (LocalBusiness on home + ProfessionalService on every
 * page in the layout) into one node — saves ~3KB on every HTML response.
 *
 * `rating` must come from `getAggregateRating()` in src/lib/google-reviews.ts,
 * which returns null when there is no live data. Omit the node rather than
 * inventing numbers: this used to hardcode 5 stars from 12 reviews on every
 * page regardless of reality, which is a structured-data policy violation and
 * risks a manual action that would strip every rich result on the domain.
 */
/** Towns the studio names as served, in the order the service pages list them. */
const SERVED_TOWNS = [
  'Padova', 'Abano Terme', 'Selvazzano Dentro', 'Rubano', 'Vigonza', 'Cadoneghe', 'Albignasego',
  'Piove di Sacco', 'Cittadella', 'Este', 'Monselice', 'Venezia', 'Mestre', 'Treviso', 'Vicenza', 'Verona', 'Rovigo',
];

export function generateStructuredDataLocalBusiness(
  locale: Locale = 'it',
  rating?: AggregateRatingInput | null,
) {
  const baseUrl = `${siteConfig.url}/${locale}`;
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${siteConfig.url}#localbusiness`,
    name: siteConfig.name,
    image: [
      `${siteConfig.url}/assets/logo-512.png`,
      siteConfig.ogImage,
    ],
    url: baseUrl,
    telephone: '+39-320-222-3322',
    email: 'info@studiofaraj.it',
    description: seoConfig[locale].description,
    // Facts already stated on the site (llms.txt, Chi siamo): who and since when.
    // The founder's @id is the Person node on /chi-siamo, so the two connect.
    foundingDate: '2020',
    founder: {
      '@type': 'Person',
      '@id': `${siteConfig.url}#person-hussein-faraj`,
      name: FOUNDER.name,
      url: `${siteConfig.url}/it${FOUNDER.path}`,
    },
    // Must match the Google Business Profile listing (place ChIJV_YxeITzBAERefznEKaDrkc)
    // exactly — the same address the /contatti map shows.
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Via Ludovico Ariosto, 42',
      addressLocality: 'Padova',
      addressRegion: 'Veneto',
      postalCode: '35128',
      addressCountry: 'IT',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '45.4082042',
      longitude: '11.9020704',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '10:00',
        closes: '14:00',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+39-320-222-3322',
      email: 'info@studiofaraj.it',
      contactType: 'customer service',
      url: `${baseUrl}/contatti`,
      availableLanguage: ['Italian', 'English'],
    },
    priceRange: '$$',
    currenciesAccepted: 'EUR',
    // As the terms state: bank transfer, and card for quotes paid online (Stripe).
    paymentAccepted: locale === 'it' ? 'Bonifico bancario, Carta di credito' : 'Bank transfer, Credit card',
    // The towns the service pages name as served (SERVICE_AREA in
    // src/lib/service-local-content.ts), then the wider areas.
    areaServed: [
      ...SERVED_TOWNS.map((name) => ({ '@type': 'City', name })),
      { '@type': 'AdministrativeArea', name: 'Veneto' },
      { '@type': 'Country', name: locale === 'it' ? 'Italia' : 'Italy' },
      { '@type': 'Place', name: locale === 'it' ? 'Unione Europea' : 'European Union' },
    ],
    availableLanguage: ['Italian', 'English'],
    knowsAbout: [
      'Full-Stack Web Development',
      'Custom E-Commerce Development',
      'React', 'Next.js', 'TypeScript', 'Astro', 'Node.js', 'Express', 'Python', 'Java',
      'Tailwind CSS', 'PostgreSQL', 'MySQL', 'Stripe', 'Local SEO',
      'UI/UX Design',
      'SEO & Web Marketing',
      'Cloud Hosting & Infrastructure',
      'AI & Automation',
      'Firebase', 'Vercel', 'Docker',
      'REST API', 'Headless CMS',
    ],
    // The Google Business Profile listing (MAPS_CID in src/lib/contact-info.ts).
    hasMap: 'https://www.google.com/maps?cid=5165210571911986297',
    sameAs: [
      'https://www.instagram.com/studiofaraj.it',
      'https://www.linkedin.com/in/studio-faraj-47923b389/',
      'https://www.facebook.com/share/18JVysxoGo/?mibextid=wwXIfr',
    ],
    // Only present when real review data was fetched — see the note above.
    ...(rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(rating.ratingValue),
        reviewCount: String(rating.reviewCount),
        bestRating: '5',
      },
    }),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: locale === 'it' ? 'Servizi di Sviluppo Web Full-Stack' : 'Full-Stack Web Development Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: locale === 'it' ? 'Sviluppo Web Full-Stack su Misura' : 'Custom Full-Stack Web Development' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: locale === 'it' ? 'E-Commerce Personalizzato' : 'Custom E-Commerce' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: locale === 'it' ? 'Web design e UI/UX' : 'Web and UI/UX design' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: locale === 'it' ? 'SEO e Web Marketing' : 'SEO & Web Marketing' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: locale === 'it' ? 'AI e Automazione' : 'AI & Automation' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: locale === 'it' ? 'Hosting Gestito e Cloud' : 'Managed Hosting & Cloud' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: locale === 'it' ? 'Manutenzione e Supporto' : 'Maintenance & Support' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: locale === 'it' ? 'Consulenza IT Strategica' : 'Strategic IT Consulting' } },
      ],
    },
  };
}

export function generateStructuredDataService(name: string, description: string, url: string, locale: Locale = 'it') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: name,
    provider: {
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      url: `${siteConfig.url}/${locale}`,
    },
    areaServed: [
      { '@type': 'City', name: 'Padova' },
      { '@type': 'AdministrativeArea', name: 'Veneto' },
      { '@type': 'Country', name: locale === 'it' ? 'Italia' : 'Italy' },
      { '@type': 'Place', name: locale === 'it' ? 'Unione Europea' : 'European Union' },
    ],
    description: description,
    url: url,
    inLanguage: locale === 'it' ? 'it' : 'en',
  };
}

/** The founder, as /chi-siamo presents him: the one person a post can be credited to with a profile behind it. */
export const FOUNDER = { name: 'Hussein Faraj', path: '/chi-siamo' } as const;

/** "Studio Faraj", "Studio Faraj Team" or no byline: the studio, not a person. */
export function isStudioAuthor(author?: string | null): boolean {
  const name = (author ?? '').trim().toLowerCase();
  return !name || name.startsWith(siteConfig.name.toLowerCase());
}

export function generateStructuredDataBlogPosting(
  title: string,
  description: string,
  url: string,
  image: string,
  publishedTime: string,
  modifiedTime?: string,
  author?: string,
  images?: string[]
) {
  const allImages = images && images.length > 0 
    ? [image, ...images].filter(Boolean)
    : [image];
  
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: description,
    image: allImages.length === 1 ? allImages[0] : allImages,
    datePublished: publishedTime,
    dateModified: modifiedTime || publishedTime,
    // A named byline is attributed to a Person, not the Organization: Google's
    // guidance on who-wrote-this leans on identifiable authors, and for a small
    // studio that is one of the few E-E-A-T signals available. Posts with no
    // byline stay attributed to the Organization rather than inventing one.
    author: isStudioAuthor(author)
      ? { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url }
      : {
          '@type': 'Person',
          name: author!.trim(),
          ...(author!.trim() === FOUNDER.name && {
            url: `${siteConfig.url}/it${FOUNDER.path}`,
            worksFor: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
          }),
        },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/assets/logo-512.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}

export function generateStructuredDataArticle(
  title: string,
  description: string,
  url: string,
  image: string,
  publishedTime: string,
  modifiedTime?: string,
  author?: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description,
    image: image,
    datePublished: publishedTime,
    dateModified: modifiedTime || publishedTime,
    author: {
      '@type': 'Organization',
      name: author || siteConfig.name,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/assets/logo-512.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}

/**
 * Breadcrumb for a normal second-level page (Home > This page).
 *
 * Most static pages had no BreadcrumbList at all — only the service pages,
 * projects and blog posts did. Google uses it to render the breadcrumb trail in
 * place of the raw URL in results, so a page without one shows a bare URL while
 * its siblings show a readable path.
 */
export function generateStructuredDataPageBreadcrumb(
  locale: Locale,
  page: { name: string; path: string },
) {
  return generateStructuredDataBreadcrumbList([
    { name: 'Home', url: `${siteConfig.url}/${locale}` },
    { name: page.name, url: `${siteConfig.url}/${locale}${page.path}` },
  ]);
}

/**
 * Person schema for the people behind the studio.
 *
 * E-E-A-T leans on identifiable, credentialed humans, and for a small studio
 * competing against established agencies that is one of the few trust signals
 * available. Deliberately minimal: name, role, employer, photo and the page
 * they appear on. Do not add credentials, awards or sameAs profiles that cannot
 * be verified — fabricated author authority is worse than none.
 */
export function generateStructuredDataPerson(person: {
  name: string;
  jobTitle: string;
  image?: string;
  url: string;
  description?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteConfig.url}#person-${person.name.toLowerCase().replace(/\s+/g, '-')}`,
    name: person.name,
    jobTitle: person.jobTitle,
    url: person.url,
    ...(person.image && { image: `${siteConfig.url}${person.image}` }),
    ...(person.description && { description: person.description }),
    worksFor: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Padova',
      addressRegion: 'Veneto',
      addressCountry: 'IT',
    },
  };
}

export function generateStructuredDataBreadcrumbList(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateStructuredDataFAQPage(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateStructuredDataCollectionPage(
  name: string,
  description: string,
  url: string,
  items: Array<{ name: string; url: string; image?: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: name,
    description: description,
    url: url,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: item.url,
        ...(item.image && { image: item.image }),
      })),
    },
  };
}

export function generateStructuredDataCreativeWork(
  name: string,
  description: string,
  url: string,
  image: string,
  datePublished: string,
  dateModified?: string,
  creator?: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: name,
    description: description,
    url: url,
    image: image,
    datePublished: datePublished,
    dateModified: dateModified || datePublished,
    creator: {
      '@type': 'Organization',
      name: creator || siteConfig.name,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/assets/logo-512.png`,
        width: 512,
        height: 512,
      },
    },
  };
}
