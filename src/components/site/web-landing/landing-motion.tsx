'use client';

import { useEffect, useLayoutEffect } from 'react';
import { LANDING_ID } from './boot';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Reveals [data-in] elements as they enter, feeds --q and --p to
 * [data-scrub] ones, and tucks the phone bar away at the form.
 */
export function LandingMotion() {
  useIsoLayoutEffect(() => {
    const root = document.getElementById(LANDING_ID);
    if (!root) return;
    const motion = !matchMedia('(prefers-reduced-motion:reduce)').matches;
    // Client-side navigation doesn't run the inline script.
    if (motion) root.setAttribute('data-m', '');
    root.setAttribute('data-ready', '');

    let waiting = [...root.querySelectorAll<HTMLElement>('[data-in=""]')];
    const scrub = motion ? [...root.querySelectorAll<HTMLElement>('[data-scrub]')] : [];
    const bar = root.querySelector<HTMLElement>('[data-bar]');
    const form = root.querySelector<HTMLElement>('[data-form]');
    let queued = 0;

    const frame = () => {
      queued = 0;
      const height = window.innerHeight;
      waiting = waiting.filter((el) => {
        if (el.getBoundingClientRect().top > height * 0.86) return true;
        el.setAttribute('data-in', '1');
        return false;
      });
      for (const el of scrub) {
        const box = el.getBoundingClientRect();
        if (box.top > height * 1.3 || box.bottom < -height * 0.3) continue;
        el.style.setProperty('--q', (1 - (1 - clamp((height - box.top) / (height * 0.62))) ** 2).toFixed(4));
        el.style.setProperty('--p', clamp((height * 0.75 - box.top) / (height * 0.75 + box.height)).toFixed(4));
      }
      if (bar && form) bar.setAttribute('data-off', String(form.getBoundingClientRect().top < height * 0.75));
    };
    const ask = () => {
      queued ||= requestAnimationFrame(frame);
    };

    frame();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, []);

  return null;
}
