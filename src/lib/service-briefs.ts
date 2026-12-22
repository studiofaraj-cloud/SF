import type { ServiceSlug } from '@/lib/services-catalog';

/**
 * "In breve": the two- or three-sentence answer at the top of each Italian
 * service page — who does what, where, and the next step. Search engines and
 * AI assistants quote passages like this, so each one answers the page's main
 * search directly. Only facts the page itself (or the rest of the site)
 * already states: no prices, no invented figures.
 */
export const SERVICE_BRIEFS: Record<ServiceSlug, string> = {
  'sviluppo-web':
    'Studio Faraj, in via Ludovico Ariosto 42 a Padova, realizza siti web su misura senza template e consegna al cliente il codice sorgente. Per un sito vetrina di 5–8 pagine servono in genere 2–4 settimane. Per un sito aziendale con area amministrativa e gestione delle richieste considera 4–8 settimane, in base alle funzioni e ai contenuti disponibili.',
  'e-commerce':
    'Realizziamo e-commerce su misura a Padova: catalogo e varianti, carrello, pagamenti con Stripe e PayPal, spedizioni e collegamento a gestionale, magazzino o CRM. Il negozio è costruito sul tuo modo di vendere invece che sui limiti di una piattaforma in abbonamento, e alla consegna il codice è tuo.',
  'software-gestionale':
    'Studio Faraj è una software house di Padova che sviluppa gestionali su misura: commesse, cantieri, rapportini, magazzino e flussi di approvazione, integrati con i programmi che usate già. Nessun canone per utente, codice e dati vostri. Si parte dal processo che costa più ore e si cresce con l’uso reale.',
  'sviluppo-nextjs-react':
    'Sviluppiamo siti, e-commerce, web app e gestionali con Next.js, React e TypeScript, e scegliamo il resto dello stack in base al progetto: Astro o HTML puro per i siti di contenuti, Node.js, Express, Python o Java per il backend. Lo studio è a Padova e lavora da remoto con clienti in tutta Italia e all’estero; il codice è tuo.',
  'design-ui-ux':
    'Web designer a Padova: progettiamo siti e interfacce chiare, pensate per portare contatti su desktop e smartphone. Provi il sito su un prototipo cliccabile prima che venga scritto il codice, e chi progetta il design lavora con chi lo sviluppa: quello che approvi è quello che va online.',
  'seo-marketing':
    'Facciamo SEO e web marketing a Padova per aziende e artigiani che vogliono farsi trovare da chi cerca i loro servizi in zona. Si parte da un audit gratuito del sito, poi SEO tecnica, SEO locale con la scheda Google Business Profile e contenuti che rispondono alle domande dei clienti. Nessuno può garantire onestamente una posizione precisa su Google.',
  'ai-automazione':
    'Integriamo intelligenza artificiale e automazioni nei processi delle aziende di Padova e del Veneto: chatbot che rispondono dal sito con le informazioni dell’azienda, flussi che eliminano l’inserimento manuale dei dati, estrazione di informazioni da documenti. Tutto collegato ai software che usi già e documentato.',
  'hosting-cloud':
    'Offriamo hosting gestito per siti e applicazioni, con certificato SSL e backup inclusi e un referente diretto al posto del call center. Ci occupiamo anche di dominio, DNS e caselle email, e della migrazione gratuita dal tuo fornitore attuale. Lo studio è a Padova e segue clienti in tutto il Veneto.',
  manutenzione:
    'Ci occupiamo della manutenzione di siti web a Padova e in Veneto: aggiornamenti, backup verificati, sicurezza, prestazioni e piccole modifiche. Seguiamo anche siti realizzati da altri, dopo una verifica del codice, con interventi singoli senza vincoli oppure con un piano continuativo.',
  consulenza:
    'La consulenza informatica di Studio Faraj, a Padova, serve a prendere le decisioni tecniche prima di spendere: audit di quello che usi oggi, scelta delle tecnologie, revisione dei preventivi di altri fornitori e una roadmap con priorità, costi stimati e tempi. La prima call è gratuita e senza impegno.',
};
