import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT, OPEN_IN_MAPS_URL, whatsappUrl } from '@/lib/contact-info';
import { RevealWords } from '@/components/site/reveal-words';
import { WhatsAppIcon } from '@/components/site/whatsapp-icon';
import { LANDING_ID, MOTION_BOOT, WHATSAPP_TEXT } from './boot';
import { LandingMotion } from './landing-motion';
import { Shot } from './shot';
import { FOUNDER, type Shots } from './shots';
import { WebQuoteForm, type Audience } from './web-quote-form';
import s from './web-landing.module.css';

/* The pieces the landings share (web-landing.tsx, edili-landing.tsx). */

const H2 = 'rv-title text-balance font-display text-[2.1rem] font-bold leading-[1.04] tracking-[-0.03em] md:text-[clamp(2.4rem,4.4vw,3.4rem)]';
export const H3 = 'font-display text-2xl font-bold leading-tight tracking-[-0.02em]';
export const LINK = 'font-semibold text-foreground underline decoration-border decoration-2 underline-offset-[5px] transition-colors hover:decoration-primary';
export const WRAP = 'container mx-auto px-5 md:px-8';
export const SECTION = 'scroll-mt-16 py-20 lg:py-28';

export type Work = { site: string; title: string; body: string; project: string } & Shots;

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
          <Shot picture={work.desktop} alt={`Sito web realizzato per ${work.title}`} sizes={sizes} />
        </div>
      </div>
      <div className={s.phone}>
        <Shot picture={work.mobile} alt={`${work.title}, versione per telefono`} />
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

export function Title({ children }: { children: string }) {
  return <h2 className={H2}><RevealWords text={children} /></h2>;
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className={`mt-5 max-w-[60ch] text-lg leading-relaxed ${s.soft}`}>{children}</p>;
}

/** Page frame: motion, the phone bar and the theme tokens. */
export function LandingShell({ children, whatsapp = WHATSAPP_TEXT }: { children: ReactNode; whatsapp?: string }) {
  return (
    <div id={LANDING_ID} suppressHydrationWarning className={`bg-background text-foreground ${s.page}`}>
      <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />

      {children}

      <div data-bar data-off="false" suppressHydrationWarning className={s.bar}>
        <a href="#richiesta" className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-primary px-4 font-semibold text-primary-foreground">Chiedi un preventivo</a>
        <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl px-4 font-semibold ring-1 ring-inset ring-border">
          <WhatsAppIcon /> WhatsApp
        </a>
      </div>
      <LandingMotion />
    </div>
  );
}

/** The first work is shown large, the others in pairs. */
export function WorkSection({ title, lead, works }: { title: string; lead: string; works: Work[] }) {
  const [first, ...others] = works;

  return (
    <section id="lavori" className={SECTION}>
      <div className={WRAP}>
        <Title>{title}</Title>
        <Lead>{lead}</Lead>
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
  );
}

export function Founder() {
  return (
    <section id="hussein" data-scrub className={`scroll-mt-16 ${s.me}`}>
      <div className={`${WRAP} relative grid items-end lg:grid-cols-[1fr_.85fr] lg:gap-[72px]`}>
        {/* On the right from 1024px: the open hand leads to the text. */}
        <div className="relative mx-auto mt-14 w-full max-w-[290px] lg:order-2 lg:max-w-[470px]">
          <div aria-hidden className={s.meGlow} />
          <div aria-hidden className={s.rings}><i /><i /><i /></div>
          <Shot picture={FOUNDER} alt="Hussein Faraj, fondatore di Studio Faraj" sizes="(min-width: 1024px) 470px, 290px" className={`relative h-auto w-full ${s.portrait}`} />
        </div>
        <div className="relative pb-20 lg:self-center lg:py-28">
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
  );
}

export function RelatedLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <ul className="mt-10 flex flex-wrap gap-2">
      {links.map((r) => (
        <li key={r.href}>
          <Link href={r.href} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-sm font-medium ring-1 ring-inset ring-border transition-colors hover:bg-foreground hover:text-background hover:ring-foreground">
            {r.label}<ArrowUpRight aria-hidden className="h-4 w-4" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** What happens after writing, beside the form. */
export function RequestSection({ title, audience, whatsapp }: { title: string; audience?: Audience; whatsapp?: string }) {
  return (
    <section id="richiesta" className={`${SECTION} ${s.mist}`}>
      <div className={`${WRAP} grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
        <div>
          <Title>{title}</Title>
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
        <div data-in="" data-form className={`p-5 sm:p-10 ${s.card}`}><WebQuoteForm audience={audience} whatsapp={whatsapp} /></div>
      </div>
    </section>
  );
}
