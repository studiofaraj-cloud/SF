'use client';

import { Expand, X } from 'lucide-react';
import { ServiceQuoteButton } from '@/components/site/service-quote-button';
import { Shot } from '@/components/site/web-landing/shot';
import type { Picture } from '@/components/site/web-landing/shots';
import { useRef, useState } from 'react';
import styles from './preview.module.css';

type Demo = { image: Picture; name: string; title: string; service: string; message: string };

export function DemoGallery({ demos }: { demos: Demo[] }) {
  const [selected, setSelected] = useState(0);
  const demo = demos[selected];
  return (
    <div id="demo" className="min-w-0 scroll-mt-28">
      <div role="group" aria-label="Scegli una demo" className="mb-4 flex items-center gap-2">
        <span className="mr-auto text-sm font-medium">Demo di design</span>
        {demos.map((item, index) => (
          <button type="button" key={item.name} aria-pressed={selected === index} onClick={() => setSelected(index)}
            className="min-h-11 rounded-full border border-border px-3 text-sm font-semibold hover:border-primary aria-pressed:bg-foreground aria-pressed:text-background">
            {item.title}
          </button>
        ))}
      </div>
      <div key={demo.name} className={styles.concept}>
        <SitePreview image={demo.image} label={'Demo · ' + demo.name} hero />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-muted-foreground">Marchio di fantasia</span>
        <ServiceQuoteButton key={demo.name} variant="outline" service={demo.service} message={demo.message} label={'Parliamo dello stile ' + demo.name} />
      </div>
    </div>
  );
}

export function SitePreview({ image, label, hero = false, framed = false, mobile }: {
  image: Picture;
  mobile?: Picture;
  label: string;
  hero?: boolean;
  framed?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className={framed ? styles.stage : 'w-full'}>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Ingrandisci anteprima di ${label}`}
        className="block w-full overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        onClick={() => {
          dialog.current?.showModal();
          dialog.current?.scrollTo(0, 0);
        }}
      >
        <span className="flex items-center justify-between gap-2 px-4 py-3 text-left text-sm font-medium">
          <span>{label}</span>
          <Expand className="h-4 w-4 shrink-0" aria-hidden />
        </span>
        <span className={`${styles.window} ${hero ? styles.hero : ''}`}>
          <Shot
            picture={image}
            alt={`Anteprima del sito di ${label}`}
            sizes={hero ? '(min-width: 1280px) 605px, (min-width: 1024px) 50vw, 94vw' : '(min-width: 1024px) 345px, 84vw'}
            className="h-auto w-full"
            eager={hero}
          />
        </span>
      </button>
      {mobile && (
        <Shot picture={mobile} alt={`Versione mobile di ${label}`} className={styles.phone} />
      )}
      <dialog ref={dialog} aria-label={label} className="fixed inset-0 m-auto max-h-[90dvh] w-[96vw] max-w-6xl overflow-y-auto overscroll-contain rounded-xl bg-background text-foreground backdrop:bg-black/75">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-background px-4 py-2 font-semibold">
          {label}
          <button type="button" className="flex items-center gap-2 p-2" onClick={() => dialog.current?.close()}>
            Chiudi <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <Shot picture={image} alt={`Schermata completa di ${label}`} sizes="(min-width: 1200px) 1152px, 96vw" className="h-auto w-full" />
      </dialog>
    </div>
  );
}
