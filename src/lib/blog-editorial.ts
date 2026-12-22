import 'server-only';

import type { Blog } from '@/lib/definitions';
import type { JSONNode } from '@/lib/blog-content';
import { getLocalizedPath } from '@/lib/i18n-helpers';
import { nodeText, parseTiptap } from '@/lib/tiptap-outline';

// Keep these additions in the blog and its sitemaps. The homepage reads the
// original Firestore list, including the reading time of the dealership post.
const EDIT_DATE = '2026-12-18T19:00:00.000Z';

function heading(level: 2 | 3, text: string): JSONNode {
  return { type: 'heading', attrs: { level }, content: [{ type: 'text', text }] };
}

function paragraph(...parts: (string | JSONNode)[]): JSONNode {
  return {
    type: 'paragraph',
    content: parts.map((part) => typeof part === 'string' ? { type: 'text', text: part } : part),
  };
}

function link(text: string, href: string): JSONNode {
  return { type: 'text', text, marks: [{ type: 'link', attrs: { href } }] };
}

function code(text: string): JSONNode {
  return { type: 'text', text, marks: [{ type: 'code' }] };
}

const guide: JSONNode = {
  type: 'doc',
  content: [
    paragraph(
      'Cerchi il nome della tua impresa e il sito esce subito. Poi provi con «rifacimento tetti a Padova» e trovi solo i concorrenti. Google conosce almeno una pagina del tuo sito. La domanda è se conosce quella dedicata ai tetti e per quali ricerche la mostra.',
    ),
    paragraph(
      'Scegli una pagina da cui vorresti ricevere richieste di preventivo e copia il suo indirizzo completo. Tienilo a portata di mano per tutti i controlli che seguono.',
    ),

    heading(2, 'Perché non trovo il mio sito su Google?'),
    heading(3, 'Parti da una ricerca con site:'),
    paragraph(
      'Digita ', code('site:example.com'), ' su Google, sostituendo example.com con il tuo dominio. Prova anche con l’indirizzo della pagina, per esempio ', code('site:example.com/rifacimento-tetti'), '. La lista può essere incompleta. Se manca la pagina che ti interessa, verifica il singolo URL in Search Console.',
    ),
    heading(3, 'Controlla la versione che Google ha in indice'),
    paragraph(
      'Apri Google Search Console, seleziona il sito e incolla l’indirizzo in ',
      link('Controllo URL', 'https://support.google.com/webmasters/answer/9012289?hl=it'),
      '. Se la pagina è indicizzata, passa al rapporto sul rendimento. Altrimenti apri i dettagli dell’indicizzazione e leggi il motivo dell’esclusione.',
    ),
    paragraph(
      'Guarda la data dell’ultima scansione. Se hai già corretto la pagina, usa «Testa URL pubblicato» per verificare la versione che è online oggi. Il test può riuscire anche se Google deve ancora aggiornare l’indice.',
    ),
    heading(3, 'Verifica robots.txt, noindex e sitemap'),
    {
      type: 'bulletList',
      content: [
        paragraph(
          'Apri ', code('/robots.txt'), ' sul tuo dominio. Una regola ', code('Disallow'), ' che copre la cartella dei servizi può impedire a Googlebot di leggere tutte le pagine al suo interno.',
        ),
        paragraph(
          'Cerca ', code('noindex'), ' nel meta tag robots e nell’intestazione HTTP ', code('X-Robots-Tag'), '. Se la pagina deve essere pubblica e comparire su Google, rimuovi l’eventuale regola rimasta dal sito di prova. Per vedere la modifica Google deve poter scansionare l’URL.',
        ),
        paragraph(
          'Nel rapporto «Sitemap» verifica che Google abbia letto il file. Aprilo e cerca l’indirizzo definitivo della pagina. Aggiungi anche un link dalla pagina che elenca i servizi. La sitemap aiuta Google a scoprire gli URL, ma non ne garantisce l’indicizzazione.',
        ),
      ].map((item) => ({ type: 'listItem', content: [item] })),
    },
    paragraph(
      'Se hai risolto un blocco, ripeti il test e chiedi l’indicizzazione. Se invece Google segnala un duplicato, controlla prima quale indirizzo ha scelto come canonico.',
    ),

    heading(2, 'La pagina è indicizzata. Perché non arrivano visite?'),
    paragraph(
      'Apri il rapporto sul rendimento nei risultati di ricerca. Confronta gli ultimi 28 giorni con i 28 precedenti, filtra per l’URL esatto della pagina e apri la scheda «Query». Se il tuo lavoro è stagionale, guarda anche lo stesso periodo dell’anno scorso.',
    ),
    heading(3, 'Poche impressioni per il servizio'),
    paragraph(
      'Le impressioni ti dicono quanto spesso la pagina compare nei risultati. Se trovi quasi solo il nome dell’impresa, togli dal confronto le ricerche del marchio. Quali lavori ti vengono chiesti al telefono? Controlla se sul sito li chiami con le stesse parole dei clienti.',
    ),
    heading(3, 'Molte impressioni e pochi clic'),
    paragraph(
      'Prendi una ricerca pertinente e guarda la posizione media, distinguendo telefono e computer. Se il risultato è già ben visibile, leggi il titolo che compare su Google. Fra «Servizi | Rossi» e «Rifacimento tetti a Padova | Rossi», quale ti fa capire subito che hai trovato chi cercavi?',
    ),
    paragraph(
      'Se Search Console registra clic e il tuo strumento di analisi segna zero visite, controlla il periodo, il filtro sul traffico organico e il funzionamento del tracciamento dopo il consenso. Clic e sessioni sono misure diverse.',
    ),

    heading(2, 'Cosa controllare se il sito usa un template lento'),
    heading(3, 'Rendering e contenuti che compaiono solo dopo un clic'),
    paragraph(
      'Nel test dell’URL pubblicato apri la pagina testata e cerca nell’HTML il nome del servizio e il link al preventivo. Alcuni template caricano le schede solo quando tocchi un pulsante. Se manca il testo, rendilo disponibile già nell’HTML iniziale, per esempio con il rendering lato server.',
    ),
    heading(3, 'Core Web Vitals da verificare sul telefono'),
    paragraph(
      'Apri la pagina in PageSpeed Insights e guarda i dati degli utenti reali, quando disponibili. Se il contenuto principale tarda a comparire (LCP), controlla il peso della foto di apertura. Se il menu risponde in ritardo (INP), verifica gli script dei plugin. Se il pulsante si sposta mentre caricano le foto (CLS), riserva alle immagini lo spazio necessario.',
    ),
    heading(3, 'URL duplicati e pagina canonica'),
    paragraph(
      'Se lo stesso servizio si apre da due indirizzi, confronta l’URL canonico dichiarato con quello scelto da Google in Controllo URL. Fai puntare i link interni, la sitemap e il tag ', code('rel="canonical"'), ' alla versione che vuoi mantenere. Se hai sostituito definitivamente un vecchio indirizzo, reindirizzalo con un 301.',
    ),

    heading(2, 'Come costruire una pagina per chi cerca un’impresa in zona'),
    paragraph(
      'Chi cerca «quanto costa rifare un tetto» vuole capire quali voci incidono sul prezzo. Chi cerca «impresa rifacimento tetti Padova» sta scegliendo a chi chiedere un sopralluogo. Sono due intenzioni di ricerca diverse.',
    ),
    paragraph(
      'Dedica al servizio una pagina che spieghi quali coperture trattate, in quali comuni lavorate e come si svolge il sopralluogo. Mostra un tetto rifatto in zona, con foto, tipo di isolamento e durata dei lavori. Accanto alle foto metti un modo per chiedere una valutazione.',
    ),
    paragraph(
      'Per rispondere alla domanda sul costo, spiega quando entrano in gioco ponteggi, smaltimento e isolamento. Collega l’approfondimento alla pagina del servizio. Evita di copiare lo stesso testo per ogni comune cambiando solo il nome del paese.',
    ),
    heading(3, 'Come capire se la modifica funziona'),
    paragraph(
      'Annota la data e la pagina che hai modificato. Dopo la nuova scansione, confronta periodi della stessa durata e verifica se crescono i clic dalle ricerche sul servizio e le richieste di sopralluogo nella zona che copri.',
    ),
    paragraph(
      'Se vuoi leggere questi dati insieme a noi, con il servizio di ',
      link('SEO e web marketing', getLocalizedPath('/servizi/seo-marketing', 'it')),
      ' partiamo dalle pagine che hai già. Se il template ti impedisce di intervenire sulla struttura o sul modulo, possiamo progettare un ',
      link('sito web su misura', getLocalizedPath('/servizi/sviluppo-web', 'it')),
      ' partendo dalle ricerche che ti portano clienti.',
    ),
  ],
};

const GUIDE_SLUG = 'perche-il-mio-sito-non-riceve-traffico-da-google';

export const googleVisibilityGuide: Blog = {
  id: GUIDE_SLUG,
  slug: GUIDE_SLUG,
  title: 'Perché il mio sito non riceve traffico da Google?',
  excerpt: 'Ti trovi solo se cerchi il nome della tua azienda? Segui una pagina in Search Console, dall’indicizzazione ai clic, e scopri dove intervenire.',
  content: JSON.stringify(guide),
  featuredImage: `/assets/${GUIDE_SLUG}.webp`,
  published: true,
  author: 'Studio Faraj',
  topic: '/servizi/seo-marketing',
  createdAt: EDIT_DATE,
  updatedAt: '2026-12-21T20:33:00.000Z',
};

const DEALERSHIP_UPDATED = '2026-12-22T19:49:00.000Z';
const DEALERSHIP_SLUG = 'autoscout24-subito-o-sito-proprio-concessionaria-auto';
const QUESTION = 'Su AutoScout24 e Subito vendono sia i privati sia le concessionarie?';

// The 18 October post already closes with an FAQ followed by a contact prompt.
// Add the last question there, preserving later edits and the original document.
function withDealershipFaq(post: Blog): Blog {
  if (post.slug !== DEALERSHIP_SLUG || !post.published) return post;
  const doc = parseTiptap(post.content);
  if (!doc || doc.content.some((node) => nodeText(node).trim() === QUESTION)) return post;

  const faq = doc.content.findIndex((node) => node.type === 'heading' && nodeText(node).trim() === 'Domande frequenti');
  const end = faq === -1 ? -1 : doc.content.findIndex(
    (node, i) => i > faq && node.type === 'heading' && node.attrs?.level === 2,
  );
  const content = [...doc.content];
  content.splice(end < 0 ? content.length : end, 0,
    heading(faq === -1 ? 2 : 3, QUESTION),
    paragraph(
      'Sì, AutoScout24 e Subito offrono formati di annuncio diversi a privati e concessionarie, ma chi scorre le offerte confronta soprattutto i prezzi. Accanto agli annunci dei privati fatichi a distinguerti e rischi di ridurre il margine, mentre sul ',
      link('sito della tua concessionaria', getLocalizedPath('/servizi/sviluppo-web', 'it')),
      ' puoi mostrare controlli e garanzie, creare fiducia e ricevere richieste dirette.',
    ),
  );

  return {
    ...post,
    content: JSON.stringify({ ...doc, content }),
    updatedAt: post.updatedAt > DEALERSHIP_UPDATED ? post.updatedAt : DEALERSHIP_UPDATED,
  };
}

const replacements = new Map([
  ['/it/blog/lorigine-del-web-etico-e-morale', '/it/blog/origine-web'],
  ['/it/pagine-aziendali', '/it/servizi/sviluppo-web'],
]);
const constructionPath = '/it/siti-web/imprese-di-costruzioni';
const linkEditDate = '2026-12-19T12:00:00.000Z';

export function withEditorialUpdates(post: Blog): Blog {
  if (!post.published) return post;
  if (post.slug === DEALERSHIP_SLUG) return withDealershipFaq(post);
  const doc = parseTiptap(post.content);
  if (!doc) return post;

  let changed = false;
  let hasConstructionLink = false;
  function updateLinks(node: JSONNode): JSONNode {
    const result = { ...node };
    if (node.content) result.content = node.content.map(updateLinks);
    if (node.marks) result.marks = node.marks.map((mark) => {
      const href = mark.attrs?.href;
      if (mark.type !== 'link' || typeof href !== 'string') return mark;
      const path = href.replace(/^https?:\/\/(?:www\.)?studiofaraj\.it\//i, '/');
      if (path === constructionPath) hasConstructionLink = true;
      const replacement = replacements.get(path);
      if (!replacement) return mark;
      changed = true;
      return { ...mark, attrs: { ...mark.attrs, href: replacement } };
    });
    return result;
  }

  const content = doc.content.map(updateLinks);
  if (post.slug === 'sito-web-per-imprese-edili-cosa-cercano-davvero-i-clienti-prima-di-chiamarti' && !hasConstructionLink) {
    content.push(paragraph(
      'Come si passa dalle foto di un cantiere a una richiesta di sopralluogo? Nella pagina dedicata al ',
      link('sito web per un’impresa di costruzioni', constructionPath),
      ' trovi due esempi reali e i dati da chiedere al cliente nel modulo di preventivo.',
    ));
    changed = true;
  }
  if (!changed) return post;
  return {
    ...post,
    content: JSON.stringify({ ...doc, content }),
    updatedAt: post.updatedAt > linkEditDate ? post.updatedAt : linkEditDate,
  };
}
