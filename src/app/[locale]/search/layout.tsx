import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Keep localized search results crawlable so bots can see the noindex directive.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function SearchLayout({ children }: { children: ReactNode }) {
  return children;
}
