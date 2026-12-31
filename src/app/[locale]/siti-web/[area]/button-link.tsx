import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const tones = {
  solid: 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:brightness-110',
  outline: 'bg-background text-foreground ring-1 ring-inset ring-border hover:bg-foreground hover:text-background hover:ring-foreground',
  // On the navy panel, in both themes.
  white: 'bg-white text-[#08142e] hover:bg-blue-50',
  glass: 'text-white ring-1 ring-inset ring-white/40 hover:bg-white hover:text-[#08142e]',
};

/** Same height, corners and arrow as ServiceQuoteButton, for links. */
export function ButtonLink({ href, children, tone = 'outline' }: { href: string; children: ReactNode; tone?: keyof typeof tones }) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-base font-semibold leading-snug transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${tones[tone]}`}
    >
      {children}
      <ArrowRight aria-hidden className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
    </Link>
  );
}
