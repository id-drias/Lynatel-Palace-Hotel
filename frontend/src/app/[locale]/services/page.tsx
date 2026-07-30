import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { PageBanner } from '@/components/layout/PageBanner';
import { EventHallCard } from '@/components/services/EventHallCard';
import { ServiceSection } from '@/components/services/ServiceSection';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { eventHalls, services } from '@/content/services';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'services' });
  return { title: t('title'), description: t('intro') };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'services' });
  const tn = await getTranslations({ locale, namespace: 'nav' });

  return (
    <>
      <PageBanner
        eyebrow={t('eyebrow')}
        title={t('title')}
        image={services[0].images[0]}
      />

      <section className="bg-sand-50 pt-[var(--spacing-section)]">
        <Container>
          <p className="font-display text-2xl leading-relaxed text-ink-800 sm:text-3xl">
            {t('intro')}
          </p>
        </Container>
      </section>

      {services.map((service, index) => (
        <ServiceSection
          key={service.slug}
          service={service}
          reversed={index % 2 === 1}
          tone={index % 2 === 1 ? 'dark' : 'light'}
        />
      ))}

      <section className="bg-sand-100 py-[var(--spacing-section)]">
        <Container size="wide">
          <h2 className="rule-gold font-display text-4xl text-ink-900">{t('halls')}</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {eventHalls.map((hall) => (
              <EventHallCard key={hall.slug} hall={hall} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Button href="/contact" variant="outline">
              {tn('contact')}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
