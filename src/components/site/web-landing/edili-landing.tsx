import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FaqList } from '@/components/site/service-faq';
import gs from '../../../../public/assets/landing-work/gs-costruzioni.jpg';
import gsPhone from '../../../../public/assets/landing-work/gs-costruzioni-mobile.jpg';
import infissi from '../../../../public/assets/landing-work/a-infissi.jpg';
import infissiPhone from '../../../../public/assets/landing-work/a-infissi-mobile.jpg';
import novametris from '../../../../public/assets/landing-work/novametris.jpg';
import novametrisPhone from '../../../../public/assets/landing-work/novametris-mobile.jpg';
import { Founder, H3, LINK, LandingShell, Lead, RelatedLinks, RequestSection, SECTION, Title, WRAP, WorkSection, type Work } from './landing-parts';
import { WebHero, type HeroClient } from './web-hero';
import s from './web-landing.module.css';

const WHATSAPP = 'Ciao, ho un’impresa edile e vorrei parlare del sito web.';
const GUIDE = '/it/blog/sito-web-per-imprese-edili-cosa-cercano-davvero-i-clienti-prima-di-chiamarti';

// Each quote is taken word for word from the client's published review.
const CLIENTS: HeroClient[] = [
  {
    site: 'gscostruzioni.ch', name: 'GS Costruzioni & Ristrutturazioni', desktop: gs, mobile: gsPhone, google: true,
    quote: 'Il risultato finale ha superato le mie aspettative e rappresenta perfettamente l’immagine che volevo dare alla mia azienda.',
    author: 'Giuliano Subashi, GS Costruzioni',
  },
  {
    site: 'ainfissi.it', name: 'A-Infissi', desktop: infissi, mobile: infissiPhone,
    quote: 'Molto professionali, consiglio',
    author: 'Arnold Meta, A-Infissi',
  },
];

// Facts from each project's own page.
const WORK: Work[] = [
  {
    site: 'gscostruzioni.ch', title: 'GS Costruzioni, impresa edile', desktop: gs, mobile: gsPhone,
    project: 'sito-web-per-impresa-di-ristrutturazioni-in-ticino-gs-costruzioni-ristrutturazioni',
    body: 'Lavorava con il passaparola e online non c’era. Oggi ha una pagina per ogni tipo di intervento, in quattro lingue, e chi vuole un preventivo lo chiede dal sito.',
  },
  {
    site: 'ainfissi.it', title: 'A-Infissi, serramenti e posa', desktop: infissi, mobile: infissiPhone,
    project: 'sito-web-per-serramentista-in-romagna-a-infissi-gambettola',
    body: 'I lavori fatti sono divisi per località, così chi abita a Cesena vede quelli di Cesena. Sopralluoghi e preventivi arrivano in un unico pannello.',
  },
  {
    site: 'novametris.com', title: 'Novametris, rilievi per i cantieri', desktop: novametris, mobile: novametrisPhone,
    project: 'novametris-sito-web-per-marchio-di-rilievi-topografici-e-laser-scanner-3d',
    body: 'Il preventivo si chiede in tre passaggi, allegando planimetrie, foto e file DWG. Il geometra ha già il quadro tecnico prima del sopralluogo.',
  },
];

const VISITORS = [
  {
    who: 'Chi deve costruire o ristrutturare', kind: 'Ricevere preventivi',
    wants: 'Vuole vedere un lavoro simile al suo, sapere se arrivi nella sua zona e capire come chiederti un sopralluogo.',
    shows: 'Lavori con foto prima e dopo, zone servite, richiesta di preventivo con foto e planimetria allegate.',
  },
  {
    who: 'Chi cerca un’impresa per un appalto', kind: 'Mostrare i cantieri',
    wants: 'Controlla in fretta cosa sai fare, che dimensione di cantiere reggi e se sei in regola.',
    shows: 'Cantieri conclusi con il tuo ruolo, certificazioni, mezzi e, se le hai, le categorie SOA.',
  },
  {
    who: 'Chi cerca lavoro in cantiere', kind: 'Trovare personale',
    wants: 'Vuole sapere quale figura cerchi, in che zona e con quale contratto. Un’email generica non glielo dice.',
    shows: 'Una pagina «Lavora con noi» con le posizioni aperte e una candidatura che si invia dal telefono.',
  },
];

const SITE_CARD: [string, string][] = [
  ['Lavoro', 'Ampliamento di una villetta'],
  ['Comune', 'Rubano (PD)'],
  ['Di cosa ti sei occupato', 'Fondazioni, solai, copertura'],
  ['Durata', '5 mesi'],
  ['Foto', 'Prima, durante, dopo'],
  ['Importo dei lavori', 'Solo se vuoi mostrarlo'],
];

const RELATED = [
  { href: '/it/siti-web/edilizia', label: 'Siti web per l’edilizia' },
  { href: '/it/siti-web/imprese-di-ristrutturazione', label: 'Siti per imprese di ristrutturazione' },
  { href: '/it/siti-web/imprese-di-costruzioni', label: 'Sito per impresa di costruzioni' },
  { href: '/it/siti-web/geometri', label: 'Siti web per geometri' },
  { href: '/it/quanto-costa-un-sito-web', label: 'Quanto costa un sito web' },
  { href: '/it/servizi/sviluppo-web', label: 'Realizzazione siti web a Padova' },
];

/**
 * The /siti-web/imprese-edili page, on the same pieces as the web design
 * landing. A builder's visitors are checking them out, so the page is built
 * around who looks them up and what each one needs to see.
 */
export function EdiliLanding({ title, faqs }: { title: string; faqs: { question: string; answer: string }[] }) {
  return (
    <LandingShell whatsapp={WHATSAPP}>
      <WebHero
        title={title}
        lead="Prima di affidarti un cantiere, un cliente cerca il nome della tua impresa. Il sito gli fa vedere i lavori finiti e come chiederti un sopralluogo."
        clients={CLIENTS}
        crumb={{ href: '/it/siti-web/edilizia', label: 'Siti web per l’edilizia', here: 'Imprese edili' }}
        whatsapp={WHATSAPP}
      />

      <WorkSection
        title="Siti web realizzati per chi lavora nell’edilizia"
        lead="Un’impresa edile, un serramentista e un geometra. Aprili dal telefono, come farebbe un tuo cliente."
        works={WORK}
      />

      <section id="chi-ti-cerca" className={`${SECTION} ${s.mist}`}>
        <div className={WRAP}>
          <Title>Tre persone cercano la tua impresa. Vogliono cose diverse.</Title>
          <Lead>Dicci quale conta di più per te: il sito parte da lì.</Lead>
          <div className="mt-10 lg:mt-14">
            {VISITORS.map((v) => (
              <div key={v.who} data-in="" className={`grid gap-4 py-9 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-12 lg:py-11 ${s.doubt}`}>
                <h3 className={H3}>{v.who}</h3>
                <p className="leading-relaxed text-foreground/80">{v.wants}</p>
                <div className="leading-relaxed">
                  <p><b className="block font-semibold">Sul sito trova</b><span className={s.soft}>{v.shows}</span></p>
                  <a href="#richiesta" data-kind={v.kind} className={`mt-3 inline-flex min-h-[44px] items-center gap-2 font-semibold ${s.goalGo}`}>
                    Parti da qui<span className="sr-only">: {v.kind.toLowerCase()}</span> <ArrowRight aria-hidden className="h-[18px] w-[18px]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cantieri" className={SECTION}>
        <div className={`${WRAP} grid items-center gap-10 lg:grid-cols-[.85fr_1fr] lg:gap-[88px]`}>
          <div>
            <Title>Ogni cantiere finito diventa una pagina</Title>
            <Lead>Le foto sul telefono non le vede nessuno. In una scheda come questa possono trovarle le persone che cercano lo stesso lavoro nella stessa zona.</Lead>
            <p className={`mt-4 max-w-[60ch] text-lg leading-relaxed ${s.soft}`}>Se scegli un sito con area riservata, le schede nuove le aggiungi tu.</p>
            <figure data-in="" className="mt-9 max-w-[52ch]">
              <blockquote className="leading-relaxed"><mark className={s.mark}>“Durante tutto il progetto è stato sempre presente, veloce nelle modifiche e attento a ogni dettaglio.”</mark></blockquote>
              <figcaption className={`mt-2 text-[15px] ${s.soft}`}>Giuliano Subashi, GS Costruzioni, recensione su Google</figcaption>
            </figure>
          </div>
          <div data-in="" className={`p-6 md:p-11 ${s.sheet}`}>
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">Scheda cantiere</h3>
            <dl className="mt-5">
              {SITE_CARD.map(([name, value], i) => (
                <div key={name} className={`${s.row} ${s.line}`} style={{ '--n': i } as CSSProperties}>
                  <dt className={s.soft}>{name}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <p className={`mt-6 text-sm leading-relaxed ${s.soft}`}>Esempio inventato, per mostrarti com’è fatta una scheda.</p>
          </div>
        </div>
      </section>

      <Founder />

      <section className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-[72px]`}>
          <Title>Cosa mettere nel sito web di un’impresa edile</Title>
          <div>
            <div className="space-y-5 leading-relaxed text-foreground/80">
              <p>Un sito internet per un’impresa edile parte da poche pagine: una per ogni tipo di lavoro, i cantieri conclusi, chi siete, le zone in cui lavorate e i contatti. Nuove costruzioni, ampliamenti, tetti e movimento terra meritano pagine separate, perché chi cerca scrive su Google il lavoro che gli serve.</p>
              <p>Poi vengono le prove: iscrizione alla Camera di Commercio, assicurazione, certificazioni ed eventuale attestazione SOA. Spesso sono sparse tra cartelle e vecchi PDF. Le raccogliamo insieme e pubblichiamo quello che vuoi mostrare.</p>
              <p>Lo studio è a Padova. Per l’edilizia abbiamo realizzato siti in Romagna, in Lombardia e in Canton Ticino: possiamo vederci di persona o lavorare a distanza. Se vuoi capire cosa guarda un cliente prima di chiamare, leggi la <Link href={GUIDE} className={LINK}>guida per le imprese edili</Link>.</p>
            </div>
            <div className="mt-10"><FaqList id="faq-imprese-edili" faqs={faqs} /></div>
            <RelatedLinks links={RELATED} />
          </div>
        </div>
      </section>

      <RequestSection title="Raccontaci della tua impresa" audience="edili" whatsapp={WHATSAPP} />
    </LandingShell>
  );
}
