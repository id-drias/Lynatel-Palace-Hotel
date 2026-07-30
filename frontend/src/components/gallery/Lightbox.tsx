'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { img } from '@/content/hotel';

type Props = {
  images: string[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ images, index, onClose, onNavigate }: Props) {
  const t = useTranslations('gallery');

  const previous = () => onNavigate((index - 1 + images.length) % images.length);
  const next = () => onNavigate((index + 1) % images.length);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') next();
      if (event.key === 'ArrowLeft') previous();
    };
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  });

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-950/97 p-4"
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t('close')}
        className="absolute right-6 top-6 text-4xl leading-none font-extralight text-white/70 transition-colors hover:text-white"
      >
        &times;
      </button>

      <button
        type="button"
        onClick={previous}
        aria-label={t('previous')}
        className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center text-3xl text-white/60 transition-colors hover:text-gold-300 sm:left-10"
      >
        &#8249;
      </button>

      <div className="relative h-[78vh] w-full max-w-5xl">
        <Image
          key={images[index]}
          src={img(images[index])}
          alt=""
          fill
          sizes="90vw"
          className="animate-fade-up object-contain"
        />
      </div>

      <button
        type="button"
        onClick={next}
        aria-label={t('next')}
        className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center text-3xl text-white/60 transition-colors hover:text-gold-300 sm:right-10"
      >
        &#8250;
      </button>

      <p className="absolute bottom-7 text-[0.6875rem] tracking-[0.22em] text-white/50">
        {t('counter', { current: index + 1, total: images.length })}
      </p>
    </div>
  );
}
