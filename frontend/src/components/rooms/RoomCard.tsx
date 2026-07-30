import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';

import { img } from '@/content/hotel';
import type { RoomContent } from '@/content/rooms';
import type { Locale } from '@/lib/i18n/config';
import { Link } from '@/lib/i18n/navigation';

export function RoomCard({ room, priority = false }: { room: RoomContent; priority?: boolean }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;

  return (
    <Link href={`/rooms/${room.slug}`} className="group block">
      <div className="relative aspect-4/5 overflow-hidden bg-ink-800">
        <Image
          src={img(room.images[0])}
          alt={room.name[locale]}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="img-zoom object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-7">
          <h3 className="font-display text-2xl text-white">{room.name[locale]}</h3>
          <p className="mt-2 text-[0.6875rem] uppercase tracking-[0.18em] text-sand-300/80">
            {room.surfaceM2} m² &middot; {room.maxAdults} {t('common.guests')}
          </p>
          <span className="mt-5 inline-block text-[0.6875rem] uppercase tracking-[0.22em] text-gold-300 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            {t('rooms.view')}
          </span>
        </div>
      </div>
    </Link>
  );
}
