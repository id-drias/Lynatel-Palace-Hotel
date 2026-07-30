import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { PageBanner } from '@/components/layout/PageBanner';
import { LocationMap } from '@/components/sections/LocationMap';
import { Container } from '@/components/ui/Container';
import { hotel, img } from '@/content/hotel';
import { isLocale, type Locale } from '@/lib/i18n/config';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return { title: t('title') };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'about' });
  const l = (isLocale(locale) ? locale : 'fr') as Locale;

  const chapters = [
    { title: t('roomsTitle'), body: hotel.aboutRooms[l], image: hotel.media.aboutImages[1] },
    { title: t('diningTitle'), body: hotel.aboutDining[l], image: hotel.media.aboutImages[2] },
    { title: t('eventsTitle'), body: hotel.aboutEvents[l], image: hotel.media.aboutImages[0] },
  ];

  return (
    <>
      <PageBanner eyebrow={t('eyebrow')} title={t('title')} image={hotel.media.aboutBanner} />

      <section className="bg-sand-50 py-[var(--spacing-section)]">
        <Container>
          <p className="font-display text-2xl leading-relaxed text-ink-800 sm:text-3xl">
            {hotel.about[l]}
          </p>
          <p className="mt-8 leading-relaxed text-ink-500">{hotel.aboutWellness[l]}</p>
        </Container>
      </section>

      <section className="bg-sand-100 py-[var(--spacing-section)]">
        <Container size="wide">
          <p className="eyebrow text-center">{t('figuresEyebrow')}</p>
          <dl className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {hotel.stats.map((stat) => (
              <div key={stat.value} className="border-t border-ink-800/10 pt-6 text-center">
                <dt className="font-display text-4xl text-gold-600">{stat.value}</dt>
                <dd className="mt-2 text-[0.6875rem] uppercase tracking-[0.18em] text-ink-400">
                  {stat.label[l]}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-sand-50 py-[var(--spacing-section)]">
        <Container size="wide">
          <div className="space-y-24">
            {chapters.map((chapter, index) => (
              <div
                key={chapter.title}
                className={`grid items-center gap-14 lg:grid-cols-2 ${
                  index % 2 === 1 ? 'lg:[&>figure]:order-2' : ''
                }`}
              >
                <figure className="relative aspect-4/3 overflow-hidden">
                  <Image
                    src={img(chapter.image)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </figure>
                <div>
                  <h2 className="rule-gold font-display text-3xl text-ink-900 sm:text-4xl">
                    {chapter.title}
                  </h2>
                  <p className="mt-8 leading-relaxed text-ink-500">{chapter.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <LocationMap />
    </>
  );
}
