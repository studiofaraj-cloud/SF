'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { ButtonLink } from './button-link';
import { landingTestimonials as reviews } from './landing-testimonials';

/**
 * One review at a time: pick the client, read the sentence that matters, open
 * the rest if you want it. Every text is in the page from the start, and the
 * panels share one grid cell so, on wide screens, switching moves nothing below.
 */
export function ClientReviews() {
  const [active, setActive] = useState(0);
  const [full, setFull] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (index: number) => {
    if (index !== active) setFull(false);
    setActive(index);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const last = reviews.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1, ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1, ArrowUp: active === 0 ? last : active - 1,
      Home: 0, End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14">
      <div role="tablist" aria-label="Scegli il cliente" onKeyDown={onKeyDown} className="grid grid-cols-3 gap-2 lg:grid-cols-1">
        {reviews.map((r, index) => (
          <button
            key={r.name}
            ref={(node) => { tabs.current[index] = node; }}
            type="button"
            role="tab"
            id={`review-tab-${index}`}
            aria-controls={`review-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => choose(index)}
            className="flex flex-col items-center gap-2 rounded-2xl px-2 py-3 text-center transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-selected:bg-primary/10 aria-selected:shadow-[inset_0_0_0_1.5px_hsl(var(--primary)/0.4)] lg:flex-row lg:gap-4 lg:p-4 lg:text-left"
          >
            <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">{r.initials}</span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold leading-snug lg:text-base">{r.name}</span>
              <span className="mt-0.5 hidden text-sm leading-snug text-muted-foreground lg:block">{r.detail}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="grid">
        {reviews.map((r, index) => {
          const on = active === index;
          const long = r.text !== r.quote;
          return (
            <figure
              key={r.name}
              role="tabpanel"
              id={`review-${index}`}
              aria-labelledby={`review-tab-${index}`}
              className={`col-start-1 row-start-1 motion-safe:transition-opacity motion-safe:duration-500 ${on ? '' : 'invisible opacity-0 max-lg:hidden'}`}
            >
              <blockquote>
                <p hidden={on && full} className="font-display text-[1.7rem] font-bold leading-[1.22] tracking-tight md:text-[2.4rem] md:leading-[1.18]">“{r.quote}”</p>
                {long && <p hidden={!(on && full)} className="max-w-3xl whitespace-pre-line text-lg leading-relaxed">“{r.text}”</p>}
              </blockquote>
              <figcaption className="mt-5 text-muted-foreground lg:sr-only">{r.name}, {r.detail}</figcaption>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                <ButtonLink tone="solid" href={'/it/projects/' + r.project}>Vedi il progetto</ButtonLink>
                {long && (
                  <button
                    type="button"
                    aria-expanded={on && full}
                    onClick={() => setFull(!full)}
                    className="min-h-[48px] font-semibold underline decoration-primary/60 underline-offset-4 hover:decoration-current"
                  >
                    {on && full ? 'Mostra meno' : 'Leggi tutta la recensione'}
                  </button>
                )}
              </div>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
