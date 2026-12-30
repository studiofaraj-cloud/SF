import type { Picture } from './shots';

/** A picture served as it is, without the on-demand optimiser (see shots.ts). */
export function Shot({ picture: { small, large }, alt, sizes, eager = false, className }: {
  picture: Picture;
  alt: string;
  sizes?: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      sizes={small && sizes}
      srcSet={small && `${small.src} ${small.width}w, ${large.src} ${large.width}w`}
      src={large.src}
      width={large.width}
      height={large.height}
      alt={alt}
      className={className}
    />
  );
}
