'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { suggestPages, type SuggestionCandidate, type SuggestionKind } from '@/lib/not-found-suggestions';

/**
 * The "Forse cercavi" list: worked out in the browser from the address it
 * shows (a rewritten 404 renders under another path on the server). Nothing
 * renders when no page matches; the destinations below stay the way back.
 */
export function NotFoundSuggestions({
  candidates,
  title,
  kinds,
}: {
  candidates: SuggestionCandidate[];
  title: string;
  kinds: Record<SuggestionKind, string>;
}) {
  const [found, setFound] = useState<SuggestionCandidate[]>([]);

  useEffect(() => {
    setFound(suggestPages(window.location.pathname, candidates));
  }, [candidates]);

  if (found.length === 0) return null;

  return (
    <section aria-labelledby="nf-suggestions">
      <h2 id="nf-suggestions" className="font-display text-2xl font-bold tracking-[-0.02em] md:text-[1.75rem]">
        {title}
      </h2>
      <ul className="mt-6 border-t border-border">
        {found.map((s) => (
          <li key={s.href} className="border-b border-border">
            <Link
              href={s.href}
              className="group flex items-center justify-between gap-6 py-6 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
            >
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">{kinds[s.kind]}</span>
                <span className="mt-1 block text-balance font-display text-xl font-bold leading-snug tracking-[-0.015em] md:text-2xl">
                  {s.label}
                </span>
              </span>
              <ArrowRight aria-hidden className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
