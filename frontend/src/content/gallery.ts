/** Every published photograph, grouped by the gallery filter tabs. */

import type { Localized } from './hotel';

export type GalleryCategory = {
  slug: string;
  label: Localized;
  images: string[];
};

export const galleryCategories: GalleryCategory[] = [
  {
    slug: 'rooms',
    label: { fr: 'Chambres et suites', ar: 'الغرف والأجنحة' },
    images: [
      '/images/rooms/chambre-standard-1.jpg',
      '/images/rooms/chambre-standard-2.jpg',
      '/images/rooms/chambre-standard-3.jpg',
      '/images/rooms/chambre-standard-4.jpg',
      '/images/rooms/suite-junior-1.jpg',
      '/images/rooms/suite-junior-2.jpg',
      '/images/rooms/suite-junior-3.jpg',
      '/images/rooms/suite-executive-1.jpg',
      '/images/rooms/suite-executive-2.jpg',
      '/images/rooms/suite-executive-3.jpg',
      '/images/rooms/suite-executive-4.jpg',
      '/images/rooms/suite-royale-1.jpg',
      '/images/rooms/suite-royale-2.jpg',
      '/images/rooms/suite-royale-3.jpg',
      '/images/rooms/suite-royale-4.jpg',
      '/images/rooms/suite-royale-5.jpg',
    ],
  },
  {
    slug: 'dining',
    label: { fr: 'Restauration', ar: 'المطاعم' },
    images: [
      '/images/dining/el-kheyma-1.jpg',
      '/images/dining/el-kheyma-2.jpg',
      '/images/dining/el-kheyma-3.jpg',
      '/images/dining/el-kheyma-4.jpg',
      '/images/dining/sedrata-1.jpg',
      '/images/dining/sedrata-2.jpg',
      '/images/dining/el-mayda-1.jpg',
      '/images/dining/el-mayda-2.jpg',
      '/images/dining/el-mayda-3.jpg',
    ],
  },
  {
    slug: 'wellness',
    label: { fr: 'Loisirs et bien-être', ar: 'الترفيه والاستجمام' },
    images: [
      '/images/wellness/spa-1.jpg',
      '/images/wellness/spa-2.jpg',
      '/images/wellness/spa-3.jpg',
      '/images/wellness/spa-4.jpg',
      '/images/wellness/spa-5.jpg',
      '/images/wellness/spa-6.jpg',
    ],
  },
  {
    slug: 'events',
    label: { fr: 'Événementiel', ar: 'المناسبات' },
    images: [
      '/images/events/salle-1.jpg',
      '/images/events/salle-2.jpg',
      '/images/events/salle-3.jpg',
      '/images/events/salle-4.jpg',
      '/images/events/salle-5.jpg',
      '/images/events/salle-6.jpg',
    ],
  },
  {
    slug: 'hotel',
    label: { fr: "L'hôtel", ar: 'الفندق' },
    images: [
      '/images/hotel/hotel-1.jpg',
      '/images/hotel/hotel-2.jpg',
      '/images/hotel/hotel-3.jpg',
    ],
  },
];

export const allGalleryImages: string[] = galleryCategories.flatMap((c) => c.images);
