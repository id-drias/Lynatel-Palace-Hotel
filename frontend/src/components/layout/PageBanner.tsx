import Image from 'next/image';

import { img } from '@/content/hotel';

type Props = {
  eyebrow: string;
  title: string;
  image: string;
};

/** The dark banner every inner page opens with, so the header stays legible. */
export function PageBanner({ eyebrow, title, image }: Props) {
  return (
    <section className="relative flex h-[60vh] min-h-96 items-end overflow-hidden">
      <Image
        src={img(image)}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-ink-950/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 sm:px-8">
        <p className="animate-fade-up eyebrow text-gold-300">{eyebrow}</p>
        <h1
          className="animate-fade-up mt-4 font-display text-5xl text-white sm:text-6xl lg:text-7xl"
          style={{ animationDelay: '120ms' }}
        >
          {title}
        </h1>
      </div>
    </section>
  );
}
