'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { whatsappUrl } from '@/lib/contact-info';
import { SectionEdge } from '@/components/site/section-edge';
import { WhatsAppIcon } from '@/components/site/whatsapp-icon';
import { WHATSAPP_TEXT } from './boot';
import s from './web-landing.module.css';

export type HeroClient = {
  site: string;
  name: string;
  desktop: StaticImageData;
  mobile: StaticImageData;
  quote: string;
  author: string;
  /** The review is a five-star one on Google. */
  google?: boolean;
};

const HOLD = 6600;

/**
 * The navy opening. Real client sites take turns in the browser window, each
 * with its own client's words. It rests while off screen, when paused and
 * for visitors who prefer less motion.
 */
export function WebHero({ title, lead, clients, crumb = { href: '/it/servizi', label: 'Servizi', here: 'Siti web' }, whatsapp = WHATSAPP_TEXT }: {
  title: string;
  lead: string;
  clients: HeroClient[];
  crumb?: { href: string; label: string; here: string };
  whatsapp?: string;
}) {
  const [{ at, was }, setTurn] = useState({ at: 0, was: -1 });
  const [still, setStill] = useState(false);
  const [seen, setSeen] = useState(true);
  const [address, setAddress] = useState(clients[0].site);
  const stage = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const typed = useRef(clients[0].site);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => setSeen(entries[entries.length - 1].isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (still || !seen || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) setTurn((t) => ({ at: (t.at + 1) % clients.length, was: t.at }));
    }, HOLD);
    return () => clearInterval(timer);
  }, [still, seen, clients.length]);

  // The address is deleted and typed again.
  useEffect(() => {
    const target = clients[at].site;
    if (typed.current === target) return;
    let deleting = true;
    const timer = setInterval(() => {
      if (deleting) {
        typed.current = typed.current.slice(0, -2);
        if (!typed.current) deleting = false;
      } else {
        typed.current = target.slice(0, typed.current.length + 1);
      }
      setAddress(typed.current);
      if (!deleting && typed.current === target) clearInterval(timer);
    }, 38);
    return () => clearInterval(timer);
  }, [at, clients]);

  // With a mouse, the window leans toward the pointer.
  useEffect(() => {
    const el = tilt.current;
    const area = el?.closest('header');
    if (!el || !area || still || !matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return;
    let x = 0, y = 0, toX = 0, toY = 0, raf = 0;
    const step = () => {
      x += (toX - x) * 0.08;
      y += (toY - y) * 0.08;
      el.style.setProperty('--ry', `${x.toFixed(2)}deg`);
      el.style.setProperty('--rx', `${y.toFixed(2)}deg`);
      raf = Math.abs(toX - x) + Math.abs(toY - y) > 0.02 ? requestAnimationFrame(step) : 0;
    };
    const go = (a: number, b: number) => {
      toX = a;
      toY = b;
      raf ||= requestAnimationFrame(step);
    };
    const move = (e: PointerEvent) => go((e.clientX / innerWidth - 0.5) * 14, -(e.clientY / innerHeight - 0.5) * 9);
    const leave = () => go(0, 0);
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', leave);
    };
  }, [still]);

  const turn = (i: number) => (i === at ? 'cur' : i === was ? 'old' : undefined);

  return (
    <header data-dark-top data-still={still} className={s.hero}>
      <div aria-hidden className={s.glow} />
      <div aria-hidden className={s.rings}><i /><i /><i /></div>

      <div className="container relative mx-auto grid items-center gap-12 px-5 pb-28 pt-28 md:px-8 lg:grid-cols-[1fr_1.06fr] lg:gap-16 lg:pb-40 lg:pt-36">
        <div className="min-w-0">
          <nav aria-label="Percorso" className="text-sm text-white/65">
            <Link href={crumb.href} className="underline-offset-4 hover:text-white hover:underline">{crumb.label}</Link> / {crumb.here}
          </nav>
          <h1 className="mt-5 text-balance font-display text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.036em] md:text-[clamp(3.2rem,5.4vw,4.4rem)]">
            {title.split(' ').map((word, i) => (
              <span key={word}>
                {i > 0 && ' '}
                <span className={s.word}><span style={{ '--i': i } as CSSProperties}>{word}</span></span>
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[520px] text-lg leading-relaxed text-white/80 md:text-xl md:leading-relaxed">{lead}</p>
          <div className={`mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap ${s.up}`} style={{ '--d': '.4s' } as CSSProperties}>
            <a href="#richiesta" className={`group inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${s.sheen}`}>
              Chiedi un preventivo gratuito
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener noreferrer" className="hidden min-h-[54px] items-center justify-center gap-2.5 rounded-xl px-6 font-semibold ring-1 ring-inset ring-white/35 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-[901px]:inline-flex">
              <WhatsAppIcon /> Scrivi su WhatsApp
            </a>
          </div>
          <p className={`mt-4 text-[15px] text-white/70 ${s.up}`} style={{ '--d': '.5s' } as CSSProperties}>Ti risponde Hussein entro 24 ore lavorative.</p>

          <div className={`mt-7 max-w-[520px] border-t border-white/20 pt-5 ${s.says} ${s.up}`} style={{ '--d': '.6s' } as CSSProperties}>
            {clients.map((c, i) => (
              <figure key={c.site} className={s.say} data-on={i === at}>
                <blockquote className="leading-relaxed md:text-lg">“{c.quote}”</blockquote>
                <figcaption className="mt-1 text-[15px] text-white/70">
                  {c.author}
                  {c.google && (
                    <> <span role="img" aria-label="5 stelle" className="mx-1 tracking-[2px] text-[#ffc94d]">★★★★★</span> su Google</>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div ref={stage} className={`min-w-0 ${s.stage}`}>
          <div ref={tilt} className={s.tilt}>
            <div className={s.win}>
              <div className={s.addr}>
                <span aria-hidden>{address || '\u200b'}</span>
                {address !== clients[at].site && <span aria-hidden className={s.caret} />}
                <button type="button" onClick={() => setStill((v) => !v)} aria-label={still ? 'Riprendi le animazioni' : 'Ferma le animazioni'} className={s.pause}>
                  {still ? <Play className="h-3.5 w-3.5" fill="currentColor" /> : <Pause className="h-3.5 w-3.5" fill="currentColor" />}
                </button>
              </div>
              <div className={s.view}>
                {clients.map((c, i) => (
                  <div key={c.site} className={s.slide} data-s={turn(i)} aria-hidden={i !== at}>
                    <Image src={c.desktop} alt={`Sito web realizzato per ${c.name}`} sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 92vw" loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'low'} />
                  </div>
                ))}
              </div>
            </div>
            <div className={s.phone}>
              {clients.map((c, i) => (
                <div key={c.site} className={s.slide} data-s={turn(i)} aria-hidden={i !== at}>
                  <Image src={c.mobile} alt={`${c.name} sul telefono`} sizes="150px" loading={i === 0 ? 'eager' : 'lazy'} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <SectionEdge shape="arc" edge="bottom" />
    </header>
  );
}
