import { canUseAnalytics, hasCookieConsent } from '@/lib/cookie-preferences';
import { areaPath, areaSlugs } from '@/lib/web-areas';

/** Besides the area pages, the landings with their own form. */
const TRACKED = ['/it/servizi/sviluppo-web', '/it/siti-web/imprese-edili'];

/**
 * Reports a quote form being opened or sent, from the web design pages only
 * and only after analytics consent.
 */
export function trackQuote(event: 'quote_form_open' | 'generate_lead', formId: string) {
  const path = window.location.pathname;
  const area = areaSlugs.find((slug) => path === '/it' + areaPath(slug));
  if (!area && !TRACKED.includes(path)) return;
  try {
    if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && window.gtag && hasCookieConsent() && canUseAnalytics()) {
      window.gtag('event', event, { form_id: formId, ...(area && { landing_area: area }) });
    }
  } catch {
    // Analytics must never interrupt a quote request.
  }
}
