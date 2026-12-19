import { setRequestLocale } from 'next-intl/server';
import { ServicePage } from '@/components/site/service-page';
import { buildServiceContent, getServiceProof } from '@/lib/service-content';
import type { Locale } from '@/i18n/config';

// Refreshed hourly, like the portfolio project it cites.
export const revalidate = 3600;

export default async function ManutenzionePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang: Locale = locale === 'en' ? 'en' : 'it';
  setRequestLocale(lang);
  const [content, proof] = await Promise.all([buildServiceContent('manutenzione', lang), getServiceProof('manutenzione')]);
  if (lang === 'it') {
    content.lead = 'Un modulo che smette di inviare richieste può passare inosservato per giorni. A Padova e in tutto il Veneto ci occupiamo di aggiornamenti, backup e assistenza tecnica per siti aziendali ed e-commerce.';
    content.sections.push({
      kind: 'steps',
      title: 'Come controllare il sito prima e dopo un aggiornamento',
      items: [
        { title: 'Individuiamo le funzioni essenziali', description: 'Per un’impresa può essere la richiesta di preventivo. Per un negozio online seguiamo il percorso dal carrello alla conferma dell’ordine.' },
        { title: 'Prepariamo il ripristino', description: 'Prima di intervenire controlliamo quali dati copre il backup e come recuperare la versione precedente se un aggiornamento crea problemi.' },
        { title: 'Proviamo il percorso del cliente', description: 'Se il sito raccoglie contatti, inviamo una richiesta di prova e verifichiamo con te che arrivi alla casella giusta, anche da smartphone.' },
      ],
    }, {
      kind: 'pairs',
      title: 'Assistenza occasionale o manutenzione continuativa?',
      items: [
        { name: 'Ho un problema adesso', description: 'Indicaci la pagina, cosa hai provato a fare e da quando compare l’errore. Se il problema riguarda un ordine, evita di inviarci dati personali dei clienti.' },
        { name: 'Voglio un piano di manutenzione', description: 'Partiamo dalla frequenza con cui cambiano i dati. Un sito vetrina aggiornato ogni mese e un negozio che riceve ordini ogni ora richiedono tempi di ripristino e backup diversi. Concordiamo insieme controlli, priorità e costi.' },
      ],
    });
  }
  return <ServicePage content={content} proof={proof} locale={lang} />;
}
