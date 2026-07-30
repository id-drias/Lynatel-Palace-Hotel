import Image from 'next/image';
import { useLocale } from 'next-intl';

import { Container } from '@/components/ui/Container';
import { img } from '@/content/hotel';
import type { ServiceContent } from '@/content/services';
import type { Locale } from '@/lib/i18n/config';
import { cn } from '@/lib/utils/cn';

type Props = { service: ServiceContent; reversed?: boolean; tone?: 'light' | 'dark' };

export function ServiceSection({ service, reversed = false, tone = 'light' }: Props) {
  const locale = useLocale() as Locale;
  const dark = tone === 'dark';

  return (
    <section
      id={service.slug}
      className={cn('scroll-mt-28 py-[var(--spacing-section)]', dark ? 'bg-ink-950' : 'bg-sand-50')}
    >
      <Container size="wide">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className={cn('relative', reversed && 'lg:order-2')}>
            <div className="relative aspect-4/3 overflow-hidden">
              <Image
                src={img(service.images[0])}
                alt={service.name[locale]}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            {service.images[1] ? (
              <div
                className={cn(
                  'absolute -bottom-8 hidden aspect-square w-40 overflow-hidden shadow-[var(--shadow-lift)] lg:block',
                  reversed ? 'ltr:-left-8 rtl:-right-8' : 'ltr:-right-8 rtl:-left-8',
                )}
              >
                <Image
                  src={img(service.images[1])}
                  alt=""
                  fill
                  sizes="10rem"
                  className="object-cover"
                />
              </div>
            ) : null}
          </div>

          <div>
            <p className="eyebrow">{service.kicker[locale]}</p>
            <h2
              className={cn(
                'rule-gold mt-4 font-display text-4xl sm:text-5xl',
                dark ? 'text-sand-50' : 'text-ink-900',
              )}
            >
              {service.name[locale]}
            </h2>
            <p className={cn('mt-8 leading-relaxed', dark ? 'text-sand-300/80' : 'text-ink-500')}>
              {service.description[locale]}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
