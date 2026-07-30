import { useLocale, useTranslations } from 'next-intl';

import { ContactBlock } from './ContactBlock';
import { SocialLinks } from './SocialLinks';
import { Container } from '@/components/ui/Container';
import { rooms } from '@/content/rooms';
import { services } from '@/content/services';
import { hotel } from '@/content/hotel';
import type { Locale } from '@/lib/i18n/config';
import { Link } from '@/lib/i18n/navigation';

export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 pt-24 pb-10 text-sand-200">
      <Container size="wide">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl tracking-[0.18em] text-white">LYNATEL</p>
            <p className="mt-1 text-[0.5625rem] tracking-[0.5em] text-gold-500">PALACE</p>
            <p className="mt-8 max-w-xs text-sm leading-relaxed text-sand-300/70">
              {hotel.tagline[locale]}
            </p>
            <SocialLinks tone="light" className="mt-8" />
          </div>

          <div>
            <h2 className="text-[0.625rem] uppercase tracking-[0.22em] text-gold-500">
              {t('nav.rooms')}
            </h2>
            <nav className="mt-6 flex flex-col gap-3 text-sm">
              {rooms.map((room) => (
                <Link
                  key={room.slug}
                  href={`/rooms/${room.slug}`}
                  className="text-sand-200/80 transition-colors duration-500 hover:text-gold-300"
                >
                  {room.name[locale]}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-[0.625rem] uppercase tracking-[0.22em] text-gold-500">
              {t('nav.services')}
            </h2>
            <nav className="mt-6 flex flex-col gap-3 text-sm">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services#${service.slug}`}
                  className="text-sand-200/80 transition-colors duration-500 hover:text-gold-300"
                >
                  {service.name[locale]}
                </Link>
              ))}
            </nav>
          </div>

          <ContactBlock tone="light" />
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 text-[0.6875rem] tracking-[0.12em] text-sand-300/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {hotel.name}. {t('footer.rights')}
          </p>
          <Link href="/contact" className="uppercase transition-colors hover:text-gold-300">
            {t('footer.contactUs')}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
