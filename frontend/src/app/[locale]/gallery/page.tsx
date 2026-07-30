import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { PageBanner } from '@/components/layout/PageBanner';
import { Container } from '@/components/ui/Container';
import { galleryCategories } from '@/content/gallery';
import { hotel } from '@/content/hotel';
import { isLocale, type Locale } from '@/lib/i18n/config';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'gallery' });
  return { title: t('title') };
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'gallery' });
  const l = (isLocale(locale) ? locale : 'fr') as Locale;

  const groups = galleryCategories.map((category) => ({
    slug: category.slug,
    label: category.label[l],
    images: category.images,
  }));

  return (
    <>
      <PageBanner eyebrow={t('eyebrow')} title={t('title')} image={hotel.media.heroBanner} />

      <section className="bg-sand-50 py-[var(--spacing-section)]">
        <Container size="wide">
          <GalleryGrid groups={groups} allLabel={t('all')} />
        </Container>
      </section>
    </>
  );
}
