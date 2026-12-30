import type { CSSProperties, ReactNode } from 'react';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CONTACT, OPEN_IN_MAPS_URL, whatsappUrl } from '@/lib/contact-info';
import { SERVICE_BRIEFS } from '@/lib/service-briefs';
import { SERVICE_LOCAL_CONTENT } from '@/lib/service-local-content';
import { RevealWords } from '@/components/site/reveal-words';
import { FaqList } from '@/components/site/service-faq';
import { WhatsAppIcon } from '@/components/site/whatsapp-icon';
import founder from '@/app/[locale]/siti-web/[area]/hussein-faraj.png';
import gs from '../../../../public/assets/landing-work/gs-costruzioni.jpg';
import gsPhone from '../../../../public/assets/landing-work/gs-costruzioni-mobile.jpg';
import infissi from '../../../../public/assets/landing-work/a-infissi.jpg';
import infissiPhone from '../../../../public/assets/landing-work/a-infissi-mobile.jpg';
import miniCar from '../../../../public/assets/landing-work/minicar.jpg';
import miniCarPhone from '../../../../public/assets/landing-work/minicar-mobile.jpg';
import olio from '../../../../public/assets/landing-work/olio-di-valeria.jpg';
import olioPhone from '../../../../public/assets/landing-work/olio-di-valeria-mobile.jpg';
import { LANDING_ID, MOTION_BOOT } from './boot';
import { LandingMotion } from './landing-motion';
import { WebHero, type HeroClient } from './web-hero';
import { WebQuoteForm } from './web-quote-form';
import s from './web-landing.module.css';

const H2 = 'rv-title text-balance font-display text-[2.1rem] font-bold leading-[1.04] tracking-[-0.03em] md:text-[clamp(2.4rem,4.4vw,3.4rem)]';
const H3 = 'font-display text-2xl font-bold leading-tight tracking-[-0.02em]';
const LINK = 'font-semibold text-foreground underline decoration-border decoration-2 underline-offset-[5px] transition-colors hover:decoration-primary';
const WRAP = 'container mx-auto px-5 md:px-8';
const SECTION = 'scroll-mt-16 py-20 lg:py-28';

// Each quote is taken word for word from the client's published review.
const CLIENTS: HeroClient[] = [
  {
    site: 'gscostruzioni.ch', name: 'GS Costruzioni & Ristrutturazioni', desktop: gs, mobile: gsPhone, google: true,
    quote: 'Il risultato finale ha superato le mie aspettative e rappresenta perfettamente l’immagine che volevo dare alla mia azienda.',
    author: 'Giuliano Subashi, GS Costruzioni',
  },
  {
    site: 'oliodivaleria.it', name: 'Olio di Valeria', desktop: olio, mobile: olioPhone, google: true,
    quote: 'Hussein si è dimostrato sempre disponibile, preciso e professionale, con idee chiare e grande attenzione alle nostre esigenze.',
    author: 'L’Olio di Valeria',
  },
  {
    site: 'ainfissi.it', name: 'A-Infissi', desktop: infissi, mobile: infissiPhone,
    quote: 'Molto professionali, consiglio',
    author: 'Arnold Meta, A-Infissi',
  },
];

type Work = { site: string; title: string; body: string; project: string; desktop: StaticImageData; mobile: StaticImageData };

const WORK: Work[] = [
  {
    site: 'ainfissi.it', title: 'A-Infissi, serramenti', desktop: infissi, mobile: infissiPhone,
    project: 'sito-web-per-serramentista-in-romagna-a-infissi-gambettola',
    body: 'Chi cerca finestre vuole scegliere con calma e poi farsi prendere le misure. Qui sfoglia 20 cataloghi e chiede il sopralluogo. L’azienda trova ogni richiesta in un unico pannello.',
  },
  {
    site: 'minicardiali.it', title: 'MiniCar di Ali, auto usate', desktop: miniCar, mobile: miniCarPhone,
    project: 'sito-web-e-gestionale-per-concessionaria-auto-usate-minicar-di-ali-ibrahim',
    body: 'Il team pubblica e toglie le auto da solo, senza passare da noi. Ogni richiesta arriva già collegata alla scheda dell’auto.',
  },
  {
    site: 'oliodivaleria.it', title: 'Olio di Valeria, vendita online', desktop: olio, mobile: olioPhone,
    project: 'ecommerce-personalizzato-di-olio-di-valeria',
    body: 'Un’azienda agricola siciliana che vende il suo olio direttamente a chi lo mette in tavola, con pagamento online sul proprio sito.',
  },
];

const DOUBTS: { q: string; a: string; quote?: string; by?: string; proof?: string; href?: string; label?: string }[] = [
  {
    q: 'Quanto spenderò davvero?',
    a: 'Il preventivo è gratuito, scritto e diviso per voci. Le spese che tornano ogni anno, come dominio e hosting, sono separate: sai subito anche quanto spenderai dal secondo anno.',
    quote: 'Prezzo giusto e tanta, tanta pazienza nel guidarci.', by: 'giorgio p.',
  },
  {
    q: 'E dopo la consegna, sparite?',
    a: 'No. Hai un solo referente, che conosce il tuo sito riga per riga. Se vuoi, pensiamo noi anche ad aggiornamenti, backup e modifiche.',
    quote: 'Abbiamo realizzato il nostro sito web con loro un anno fa. […] Sono sempre disponibili a qualsiasi ora e intervengono rapidamente, senza tempi d’attesa.', by: 'Giuseppe Varotto',
  },
  {
    q: 'Non ho tempo, e nemmeno testi e foto',
    a: 'Per iniziare bastano una descrizione dei tuoi servizi e qualche lavoro fatto. Chi prepara testi e foto lo decidiamo insieme e lo scriviamo nel preventivo.',
    quote: 'Ci ha seguito e guidato durante tutto il processo, aiutandoci a individuare le soluzioni più adatte alle nostre necessità.', by: 'L’Olio di Valeria',
  },
  {
    q: 'Se cambio fornitore, perdo tutto?',
    a: 'No. Con il progetto saldato ti consegniamo codice, documentazione e credenziali. Un altro sviluppatore può continuare da lì.',
    proof: 'Il passaggio dei diritti è nei nostri termini e nel contratto di progetto.', href: '/it/terms', label: 'Leggi i termini',
  },
  {
    q: 'Mi porterà clienti?',
    a: 'Diffida di chi te lo garantisce. Noi possiamo darti un sito veloce, con pagine per i servizi e le zone in cui lavori, e verificare che ogni richiesta ti arrivi. Poi ti mostriamo come contarle.',
    proof: 'Com’era la situazione prima e cosa è cambiato, cliente per cliente.', href: '/it/projects', label: 'Leggi i progetti',
  },
];

const GOALS = [
  { kind: 'Farmi conoscere', title: 'Un sito vetrina per farti conoscere', body: 'Da 5 a 8 pagine con servizi, lavori e un modulo per ricevere richieste. In genere 2–4 settimane.' },
  { kind: 'Gestire un catalogo', title: 'Un sito web aziendale da aggiornare da solo', body: 'Catalogo, lavori e offerte in un’area riservata: pubblichi, modifichi e ricevi richieste legate a ogni scheda. In genere 4–8 settimane.' },
  { kind: 'Vendere online', title: 'Un e-commerce per vendere online', body: 'Un negozio con prodotti, pagamenti e spedizioni. I tempi dipendono da catalogo e collegamenti al magazzino.' },
  { kind: 'Rifare il mio sito', title: 'Rifare un sito web che non funziona più', body: 'Guardiamo insieme cosa tenere. Conservi il dominio, e i vecchi indirizzi portano alle pagine nuove.' },
];

const SHEET: [string, string[]][] = [
  ['Realizzazione, una volta sola', ['Progetto e prototipo da provare sul telefono', 'Sviluppo delle pagine concordate', 'Testi e foto: chi li prepara', 'Modulo collegato alla tua email', 'SEO tecnica, prove e pubblicazione']],
  ['Ogni anno', ['Dominio e hosting', 'Manutenzione, se la vuoi']],
];

const STEPS = [
  ['Ci scrivi', 'Dal modulo o su WhatsApp, come preferisci.'],
  ['Hussein ti risponde entro 24 ore lavorative', 'Con le prime domande sul tuo lavoro.'],
  ['Ne parliamo per 30 minuti, gratis', 'In chiamata o di persona a Padova.'],
  ['Ricevi il preventivo scritto', 'Lo leggi con calma e decidi tu.'],
];

function Preview({ work, sizes }: { work: Work; sizes: string }) {
  return (
    <div data-scrub className={`relative ${s.pan}`}>
      <div className={s.win}>
        <div className={s.addr}>{work.site}</div>
        <div className={s.view}>
          <Image src={work.desktop} alt={`Sito web realizzato per ${work.title}`} sizes={sizes} />
        </div>
      </div>
      <div className={s.phone}>
        <Image src={work.mobile} alt={`${work.title}, versione per telefono`} sizes="160px" />
      </div>
    </div>
  );
}

function WorkText({ work }: { work: Work }) {
  return (
    <div data-in="" className={s.txt}>
      <h3 className={H3}>{work.title}</h3>
      <p className={`mt-3 leading-relaxed ${s.soft}`}>{work.body}</p>
      <p className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
        <a href={`https://${work.site}`} target="_blank" rel="noopener noreferrer" className={LINK}>Apri {work.site}</a>
        <Link href={`/it/projects/${work.project}`} className={LINK} aria-label={`Leggi il progetto ${work.title}`}>Leggi il progetto</Link>
      </p>
    </div>
  );
}

function Title({ children }: { children: string }) {
  return <h2 className={H2}><RevealWords text={children} /></h2>;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className={`mt-5 max-w-[60ch] text-lg leading-relaxed ${s.soft}`}>{children}</p>;
}

/**
 * The Italian /servizi/sviluppo-web page. It answers a business owner's
 * doubts in the order they come up: are they good, what's the catch, does it
 * fit me, what will I pay for, who are they, what happens if I write.
 */
export function WebLanding({ title, faqs }: { title: string; faqs: { question: string; answer: string }[] }) {
  const [first, ...others] = WORK;
  let line = 0;

  return (
    <div id={LANDING_ID} suppressHydrationWarning className={`bg-background text-foreground ${s.page}`}>
      <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />

      <WebHero
        title={title}
        lead="Il tuo prossimo cliente guarda il sito prima di chiamarti. Creiamo siti web professionali, su misura, che gli dicono subito cosa fai e come contattarti."
        clients={CLIENTS}
      />

      <section id="lavori" className={SECTION}>
        <div className={WRAP}>
          <Title>Giudicaci dai siti web realizzati per i nostri clienti</Title>
          <Lead>Guardali scorrere qui, poi apri quelli veri dal tuo telefono. Sono online adesso.</Lead>
          <article className="mt-12 grid items-center gap-14 lg:mt-16 lg:grid-cols-[1.55fr_1fr] lg:gap-[72px]">
            <Preview work={first} sizes="(min-width: 1024px) 740px, 92vw" />
            <WorkText work={first} />
          </article>
          <div className="mt-20 grid gap-20 lg:mt-28 lg:grid-cols-2 lg:gap-16">
            {others.map((w) => (
              <article key={w.site} className="grid content-start gap-12">
                <Preview work={w} sizes="(min-width: 1024px) 580px, 92vw" />
                <WorkText work={w} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="domande" className={`${SECTION} ${s.mist}`}>
        <div className={WRAP}>
          <Title>I dubbi giusti da avere prima di affidare il tuo sito web</Title>
          <Lead>Al posto tuo li avremmo anche noi. Ecco le nostre risposte, con accanto qualcosa che puoi verificare.</Lead>
          <div className="mt-10 lg:mt-14">
            {DOUBTS.map((d) => (
              <div key={d.q} data-in="" className={`grid gap-4 py-9 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-12 lg:py-11 ${s.doubt}`}>
                <h3 className={H3}>{d.q}</h3>
                <p className="leading-relaxed text-foreground/80">{d.a}</p>
                {d.quote ? (
                  <figure>
                    <blockquote className="leading-relaxed"><mark className={s.mark}>“{d.quote}”</mark></blockquote>
                    <figcaption className={`mt-2 text-[15px] ${s.soft}`}>{d.by}, recensione su Google</figcaption>
                  </figure>
                ) : (
                  <p className="leading-relaxed">{d.proof}<Link href={d.href!} className={`mt-2 block w-fit text-[15px] ${LINK}`}>{d.label}</Link></p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className={WRAP}>
          <Title>Quale sito web serve alla tua azienda?</Title>
          <div className="mt-8 border-t border-border lg:mt-12">
            {GOALS.map((g) => (
              <a key={g.kind} href="#richiesta" data-kind={g.kind} data-in="" className={s.goal}>
                <h3 className={H3}>{g.title}</h3>
                <p className={`leading-relaxed ${s.soft}`}>{g.body}</p>
                <span className={`inline-flex items-center gap-2 whitespace-nowrap font-semibold ${s.goalGo}`}>Parti da qui <ArrowRight aria-hidden className="h-[18px] w-[18px]" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="preventivo" className={`${SECTION} ${s.mist}`}>
        <div className={`${WRAP} grid items-center gap-10 lg:grid-cols-[.85fr_1fr] lg:gap-[88px]`}>
          <div>
            <Title>Un preventivo per il sito web, chiaro al primo sguardo</Title>
            <Lead>Ogni progetto ha il suo prezzo, ma la struttura è sempre questa. Usala anche per confrontarci con gli altri: se in un preventivo manca una riga, chiedi perché.</Lead>
            <p className="mt-6"><Link href="/it/quanto-costa-un-sito-web" className={LINK}>Cosa fa variare il prezzo di un sito</Link></p>
          </div>
          <div data-in="" className={`p-6 md:p-11 ${s.sheet}`}>
            <p className="font-display text-2xl font-bold tracking-[-0.02em]">Preventivo, sito vetrina</p>
            {SHEET.map(([heading, rows]) => (
              <div key={heading}>
                <h3 className={`mb-1.5 mt-7 !font-sans font-semibold !tracking-normal ${s.line}`} style={{ '--n': line++ } as CSSProperties}>{heading}</h3>
                <ul>
                  {rows.map((r) => (
                    <li key={r} className={`${s.row} ${s.line}`} style={{ '--n': line++ } as CSSProperties}>{r}<i aria-hidden /></li>
                  ))}
                </ul>
              </div>
            ))}
            <p className={`mt-6 text-sm leading-relaxed ${s.soft}`}>Esempio di struttura. Date e pagamenti sono scritti nel documento: di norma un acconto all’avvio e il saldo alla consegna.</p>
          </div>
        </div>
      </section>

      <section id="hussein" data-scrub className={`scroll-mt-16 ${s.me}`}>
        <div aria-hidden className={s.meGlow} />
        <div aria-hidden className={s.rings}><i /><i /><i /></div>
        <div className={`${WRAP} relative grid items-end lg:grid-cols-[.85fr_1fr] lg:gap-[72px]`}>
          <Image src={founder} alt="Hussein Faraj, fondatore di Studio Faraj" sizes="(min-width: 1024px) 470px, 290px" className={`mx-auto mt-14 h-auto w-full max-w-[290px] lg:max-w-[470px] ${s.portrait}`} />
          <div className="pb-20 lg:self-center lg:py-28">
            <Title>Piacere, sono Hussein Faraj</Title>
            <div data-in="" className={`mt-6 space-y-5 text-lg leading-relaxed text-white/80 ${s.txt}`}>
              <p>Ho fondato Studio Faraj nel 2020. Quando ci scrivi, ti rispondo io. Al primo incontro ti chiedo di mostrarmi come lavori oggi, poi scegliamo insieme cosa mettere online subito e cosa può aspettare.</p>
              <p>Progetto e scrivo il tuo sito, e resto il tuo riferimento anche dopo.</p>
              <address className="grid gap-x-7 gap-y-2.5 border-t border-white/20 pt-7 text-base not-italic text-white sm:grid-cols-[auto_1fr]">
                <span className="text-white/60">Studio</span>
                <a href={OPEN_IN_MAPS_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-white/35 underline-offset-4 hover:decoration-white">Via Ludovico Ariosto 42, 35128 Padova</a>
                <span className="text-white/60">Telefono</span>
                <a href={`tel:${CONTACT.phone}`} className="underline decoration-white/35 underline-offset-4 hover:decoration-white">{CONTACT.phoneDisplay}</a>
                <span className="text-white/60">Partita IVA</span>
                <span>05783550287</span>
              </address>
            </div>
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-[72px]`}>
          <Title>Creazione di siti web a Padova e provincia</Title>
          <div>
            <div className="space-y-5 leading-relaxed text-foreground/80">
              <p>{SERVICE_BRIEFS['sviluppo-web']}</p>
              <p>Immagina di avere un’impresa di serramenti. Chi cerca una finestra su misura vuole vedere un lavoro simile al suo, sapere se arrivi fino a Vigonza e capire come chiederti un sopralluogo. Il sito deve rispondere a queste tre domande prima ancora del modulo.</p>
              <p>Lo studio è in città e segue la realizzazione di siti internet in tutta la provincia, da Abano Terme a Selvazzano, da Cittadella a Este. Possiamo sentirci a distanza o vederci di persona.</p>
            </div>
            <div className="mt-10"><FaqList id="faq-sviluppo-web" faqs={faqs} /></div>
            <ul className="mt-10 flex flex-wrap gap-2">
              {SERVICE_LOCAL_CONTENT.webDevelopment.related.map((r) => (
                <li key={r.href}>
                  <Link href={`/it${r.href}`} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-sm font-medium ring-1 ring-inset ring-border transition-colors hover:bg-foreground hover:text-background hover:ring-foreground">
                    {r.label}<ArrowUpRight aria-hidden className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="richiesta" className={`${SECTION} ${s.mist}`}>
        <div className={`${WRAP} grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
          <div>
            <Title>Raccontaci cosa fai</Title>
            <Lead>Bastano due righe. Nessun impegno finché non accetti un preventivo.</Lead>
            <ol data-in="" className={`mt-10 ${s.steps}`}>
              {STEPS.map(([name, body], i) => (
                <li key={name} style={{ '--n': i } as CSSProperties}>
                  <b className="block font-semibold">{name}</b>
                  <span className={s.soft}>{body}</span>
                </li>
              ))}
            </ol>
          </div>
          <div data-in="" data-form className={`p-5 sm:p-10 ${s.card}`}><WebQuoteForm /></div>
        </div>
      </section>

      <div data-bar data-off="false" suppressHydrationWarning className={s.bar}>
        <a href="#richiesta" className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-primary px-4 font-semibold text-primary-foreground">Chiedi un preventivo</a>
        <a href={whatsappUrl('Ciao, vorrei parlare di un sito web.')} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl px-4 font-semibold ring-1 ring-inset ring-border">
          <WhatsAppIcon /> WhatsApp
        </a>
      </div>
      <LandingMotion />
    </div>
  );
}
