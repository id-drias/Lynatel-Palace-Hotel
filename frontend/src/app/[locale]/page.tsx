import { setRequestLocale } from 'next-intl/server';

import { ArticlesPreview } from '@/components/sections/ArticlesPreview';
import { DiningSection } from '@/components/sections/DiningSection';
import { EventsSection } from '@/components/sections/EventsSection';
import { GalleryPreview } from '@/components/sections/GalleryPreview';
import { Hero } from '@/components/sections/Hero';
import { LocationMap } from '@/components/sections/LocationMap';
import { RoomsPreview } from '@/components/sections/RoomsPreview';
import { VideoTour } from '@/components/sections/VideoTour';
import { WelcomeSection } from '@/components/sections/WelcomeSection';
import { WellnessSection } from '@/components/sections/WellnessSection';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <WelcomeSection />
      <RoomsPreview />
      <VideoTour />
      <DiningSection />
      <WellnessSection />
      <EventsSection />
      <GalleryPreview />
      <ArticlesPreview />
      <LocationMap />
    </>
  );
}
