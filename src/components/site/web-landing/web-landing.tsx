import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICE_BRIEFS } from '@/lib/service-briefs';
import { SERVICE_LOCAL_CONTENT } from '@/lib/service-local-content';
import { FaqList } from '@/components/site/service-faq';
import gs from '../../../../public/assets/landing-work/gs-costruzioni.jpg';
import gsPhone from '../../../../public/assets/landing-work/gs-costruzioni-mobile.jpg';
import infissi from '../../../../public/assets/landing-work/a-infissi.jpg';
import infissiPhone from '../../../../public/assets/landing-work/a-infissi-mobile.jpg';
import miniCar from '../../../../public/assets/landing-work/minicar.jpg';
import miniCarPhone from '../../../../public/assets/landing-work/minicar-mobile.jpg';
import olio from '../../../../public/assets/landing-work/olio-di-valeria.jpg';
import olioPhone from '../../../../public/assets/landing-work/olio-di-valeria-mobile.jpg';
import { Founder, H3, LINK, LandingShell, Lead, RelatedLinks, RequestSection, SECTION, Title, WRAP, WorkSection, type Work } from './landing-parts';
import { WebHero, type HeroClient } from './web-hero';
import s from './web-landing.module.css';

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

/**
 * The Italian /servizi/sviluppo-web page. It answers a business owner's
 * doubts in the order they come up: are they good, what's the catch, does it
 * fit me, what will I pay for, who are they, what happens if I write.
 */
export function WebLanding({ title, faqs }: { title: string; faqs: { question: string; answer: string }[] }) {
  let line = 0;

  return (
    <LandingShell>
      <WebHero
        title={title}
        lead="Il tuo prossimo cliente guarda il sito prima di chiamarti. Creiamo siti web professionali, su misura, che gli dicono subito cosa fai e come contattarti."
        clients={CLIENTS}
      />

      <WorkSection title="Giudicaci dai siti web realizzati per i nostri clienti" lead="Guardali scorrere qui, poi apri quelli veri dal tuo telefono. Sono online adesso." works={WORK} />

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

      <Founder />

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
            <RelatedLinks links={SERVICE_LOCAL_CONTENT.webDevelopment.related.map((r) => ({ href: `/it${r.href}`, label: r.label }))} />
          </div>
        </div>
      </section>

      <RequestSection title="Raccontaci cosa fai" />
    </LandingShell>
  );
}
