'use client';

import { useActionState, useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { Check, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { createMessage } from '@/lib/message-actions';
import { whatsappUrl } from '@/lib/contact-info';
import { trackQuote } from '@/lib/quote-tracking';
import { cn } from '@/lib/utils';
import { FIELD, FieldError, SentMark } from '@/components/site/form-fields';
import { WHATSAPP_TEXT } from './boot';
import s from './web-landing.module.css';

const FORM_ID = 'web-landing-form';

type ActionState = { message: string | null; success: boolean; errors?: Record<string, string[] | undefined> };

const Frame = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 64 44" aria-hidden>
    <rect className={s.fr} x="1" y="1" width="62" height="42" rx="5" />
    {children}
  </svg>
);

type Kind = { value: string; service: string; example: string; art?: ReactNode };

/** What the site has to do: each choice is drawn as the page it needs. */
const WEB_KINDS: Kind[] = [
  {
    value: 'Farmi conoscere',
    service: 'sviluppo-web',
    example: 'Per esempio: studio dentistico ad Abano, vogliamo più prenotazioni…',
    art: (
      <Frame>
        <rect className={s.a} x="8" y="9" width="24" height="5" rx="1.5" />
        <rect className={s.b} x="8" y="18" width="18" height="3" rx="1.5" />
        <rect className={s.a} x="8" y="28" width="15" height="7" rx="2.5" />
        <rect className={s.b} x="38" y="9" width="18" height="26" rx="2.5" />
      </Frame>
    ),
  },
  {
    value: 'Gestire un catalogo',
    service: 'sviluppo-web',
    example: 'Per esempio: vendiamo auto usate e aggiorniamo le schede ogni settimana…',
    art: (
      <Frame>
        {[8, 25, 42].map((x, c) => [8, 23].map((y, l) => <rect key={`${x}-${y}`} className={c + l === 1 ? s.a : s.b} x={x} y={y} width="14" height="12" rx="2" />))}
      </Frame>
    ),
  },
  {
    value: 'Vendere online',
    service: 'e-commerce',
    example: 'Per esempio: produciamo miele e vorremmo spedirlo in tutta Italia…',
    art: (
      <Frame>
        <rect className={s.b} x="8" y="8" width="22" height="28" rx="2.5" />
        <rect className={s.b} x="35" y="9" width="20" height="4" rx="1.5" />
        <rect className={s.b} x="35" y="17" width="13" height="4" rx="1.5" />
        <rect className={s.a} x="35" y="27" width="21" height="9" rx="3" />
      </Frame>
    ),
  },
  {
    value: 'Rifare il mio sito',
    service: 'sviluppo-web',
    example: 'Per esempio: il sito è lento e non arriva più nessuna richiesta. L’indirizzo è…',
    art: (
      <Frame>
        <rect className={s.b} x="8" y="9" width="17" height="4" rx="1.5" />
        <rect className={s.b} x="8" y="17" width="17" height="3" rx="1.5" />
        <rect className={s.b} x="8" y="24" width="12" height="3" rx="1.5" />
        <path className={s.ln} d="M29 22h6M32.5 18.5l3.5 3.5-3.5 3.5" />
        <rect className={s.a} x="40" y="9" width="16" height="13" rx="2.5" />
        <rect className={s.a} x="40" y="26" width="16" height="9" rx="2.5" />
      </Frame>
    ),
  },
  { value: 'Non lo so ancora', service: 'sviluppo-web', example: 'Raccontaci cosa fai e cosa vorresti migliorare…' },
];

const like = (value: string) => WEB_KINDS.find((k) => k.value === value)?.art;

const BUILDER_KINDS: Kind[] = [
  { value: 'Ricevere preventivi', service: 'sviluppo-web', example: 'Per esempio: ristrutturiamo case tra Padova e Vicenza, ci scrivono quasi solo per passaparola…', art: like('Farmi conoscere') },
  { value: 'Mostrare i cantieri', service: 'sviluppo-web', example: 'Per esempio: abbiamo le foto di tanti lavori sul telefono e nessun posto dove mostrarle…', art: like('Gestire un catalogo') },
  {
    value: 'Trovare personale',
    service: 'sviluppo-web',
    example: 'Per esempio: cerchiamo muratori e un capocantiere in zona Cittadella…',
    art: (
      <Frame>
        <circle className={s.a} cx="19" cy="16" r="5.5" />
        <path className={s.a} d="M9 35a10 10 0 0 1 20 0z" />
        <rect className={s.b} x="36" y="11" width="20" height="4" rx="1.5" />
        <rect className={s.b} x="36" y="19" width="14" height="4" rx="1.5" />
        <rect className={s.a} x="36" y="28" width="17" height="7" rx="2.5" />
      </Frame>
    ),
  },
  { value: 'Rifare il mio sito', service: 'sviluppo-web', example: 'Per esempio: il sito è fermo da anni e i cantieri recenti non ci sono. L’indirizzo è…', art: like('Rifare il mio sito') },
  { value: 'Non lo so ancora', service: 'sviluppo-web', example: 'Raccontaci che lavori fai e cosa vorresti migliorare…' },
];

export type Audience = 'web' | 'edili';

const AUDIENCES: Record<Audience, { kinds: Kind[]; label: string; example: string; about?: string }> = {
  web: { kinds: WEB_KINDS, label: 'Di cosa ti occupi?', example: 'Per esempio: impresa di impianti a Rubano, abbiamo già un sito…' },
  edili: { kinds: BUILDER_KINDS, label: 'Che lavori fate, e dove?', example: 'Per esempio: nuove costruzioni e ampliamenti in provincia di Padova, siamo in sei…', about: 'Impresa edile' },
};

/**
 * The page's own quote form. It sends the same enquiry as the quote dialog
 * (same action, emails and inbox); the chosen goal opens the message.
 * Links with data-kind elsewhere on the page pick the goal on the way here.
 */
export function WebQuoteForm({ audience = 'web', whatsapp = WHATSAPP_TEXT }: { audience?: Audience; whatsapp?: string }) {
  const { kinds, label: question, example, about } = AUDIENCES[audience];
  const t = useTranslations('quoteDialog');
  const tServer = useTranslations('serverActions');
  const [kind, setKind] = useState('');
  const [state, dispatch] = useActionState<ActionState, FormData>(createMessage, { message: null, success: false });
  const [isPending, startTransition] = useTransition();
  const opened = useRef(false);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLElement>('a[data-kind]');
      if (link?.dataset.kind) setKind(link.dataset.kind);
    };
    document.addEventListener('click', pick);
    return () => document.removeEventListener('click', pick);
  }, []);

  useEffect(() => {
    if (!state.success) return;
    trackQuote('generate_lead', FORM_ID);
    done.current?.focus();
  }, [state]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const choice = kinds.find((k) => k.value === kind);
    const message = String(data.get('message') ?? '').trim();
    const notes = [about && `Settore: ${about}`, choice && `Obiettivo del sito: ${choice.value}`].filter(Boolean).join('\n');
    if (notes && message) data.set('message', `${notes}\n\n${message}`);
    data.set('service', choice?.service ?? 'sviluppo-web');
    data.delete('kind');
    startTransition(() => dispatch(data));
  };

  if (state.success) {
    return (
      <div ref={done} tabIndex={-1} role="status" className="flex min-h-[28rem] flex-col items-start justify-center outline-none">
        <SentMark />
        <p className="mt-7 font-display text-3xl font-bold tracking-[-0.02em]">Richiesta ricevuta</p>
        <p className={`mt-3 max-w-sm leading-relaxed ${s.soft}`}>Hussein ti risponde entro 24 ore lavorative, all’email che hai indicato.</p>
      </div>
    );
  }

  const errors = state.errors ?? {};
  const label = 'mb-2 block font-semibold';

  return (
    <form
      id={FORM_ID}
      onSubmit={submit}
      onFocus={() => {
        if (opened.current) return;
        opened.current = true;
        trackQuote('quote_form_open', FORM_ID);
      }}
      className="grid gap-5"
    >
      <input type="hidden" name="source" value="quote-dialog" />
      <input type="hidden" name="locale" value="it" />

      {state.message && !state.success && (
        <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/[0.06] px-4 py-3 text-sm text-red-700 dark:text-red-300">
          {tServer(state.message)}
        </p>
      )}

      <fieldset>
        <legend className="mb-3 font-semibold">Cosa deve fare il sito?</legend>
        <div className={s.kinds}>
          {kinds.map((k) => (
            <label key={k.value} className={k.art ? undefined : s.unsure}>
              <input type="radio" name="kind" value={k.value} checked={kind === k.value} onChange={() => setKind(k.value)} />
              <span className={s.tile}>
                {k.art}
                {k.art ? k.value : 'Non lo so ancora, ne parliamo'}
                <span aria-hidden className={s.tick}><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="wl-message" className={label}>{question}</label>
        <textarea
          id="wl-message"
          name="message"
          required
          rows={4}
          placeholder={kinds.find((k) => k.value === kind)?.example ?? example}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'wl-message-error' : undefined}
          className={cn(FIELD, 'h-auto min-h-[112px] w-full resize-y border py-3 text-base leading-relaxed outline-none md:text-base')}
        />
        <FieldError id="wl-message-error" field="message" errors={errors.message} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3.5">
        <div>
          <label htmlFor="wl-name" className={label}>Nome o azienda</label>
          <input id="wl-name" name="name" required autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'wl-name-error' : undefined} className={cn(FIELD, 'w-full border text-base outline-none md:text-base')} />
          <FieldError id="wl-name-error" field="name" errors={errors.name} />
        </div>
        <div>
          <label htmlFor="wl-email" className={label}>Email</label>
          <input id="wl-email" name="email" type="email" required autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'wl-email-error' : undefined} className={cn(FIELD, 'w-full border text-base outline-none md:text-base')} />
          <FieldError id="wl-email-error" field="email" errors={errors.email} />
        </div>
      </div>

      <label className={`flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed ${s.soft}`}>
        <input type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-[hsl(var(--primary))]" />
        <span>
          {t.rich('form.privacy', {
            link: (chunks) => (
              <Link href="/it/privacy" target="_blank" className="font-medium text-foreground underline decoration-border decoration-2 underline-offset-4 hover:decoration-primary">
                {chunks}
              </Link>
            ),
          })}
        </span>
      </label>

      <button type="submit" disabled={isPending} className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-primary px-4 font-semibold text-primary-foreground transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-70">
        {isPending ? <><Loader2 aria-hidden className="h-5 w-5 animate-spin" /> {t('form.sending')}</> : 'Chiedi il preventivo gratuito'}
      </button>
      <p className={`text-center text-[15px] ${s.soft}`}>
        Preferisci WhatsApp?{' '}
        <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline decoration-border decoration-2 underline-offset-4 hover:decoration-primary">Scrivici lì</a>
      </p>
    </form>
  );
}
