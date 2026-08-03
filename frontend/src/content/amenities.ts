/**
 * The hotel's facilities, as a flat list for the homepage grid.
 *
 * Every entry is lifted from copy the hotel already publishes — `hotel.aboutRooms`
 * and `hotel.aboutWellness` in ./hotel.ts, and the spa entry in ./services.ts.
 * The Arabic is the hotel's own wording from those same fields, not a fresh
 * translation, so the two locales stay in step with the source material.
 *
 * Nothing is added that the hotel does not claim. If a facility is not named in
 * the copy above, it does not belong in this file.
 */

import type { Localized } from './hotel';

/** Keys into the icon set in `components/concepts/AmenityGrid.tsx`. */
export type AmenityIcon =
  'wifi' | 'pool-indoor' | 'pool-outdoor' | 'hammam' | 'fitness' | 'massage' | 'salon' | 'parking';

export type Amenity = {
  slug: string;
  icon: AmenityIcon;
  label: Localized;
};

export const amenities: Amenity[] = [
  {
    slug: 'wifi',
    icon: 'wifi',
    label: { fr: 'Wifi haut débit', ar: 'اتصال ويفي عالي السرعة' },
  },
  {
    slug: 'piscine-couverte',
    icon: 'pool-indoor',
    label: { fr: 'Piscine couverte', ar: 'مسبح مغطى' },
  },
  {
    slug: 'piscine-semi-olympique',
    icon: 'pool-outdoor',
    label: { fr: 'Piscine semi-olympique', ar: 'مسبح شبه أولمبي' },
  },
  {
    slug: 'hammam',
    icon: 'hammam',
    label: { fr: 'Hammam à vapeur', ar: 'حمام بخاري' },
  },
  {
    slug: 'fitness',
    icon: 'fitness',
    label: { fr: 'Salle de fitness', ar: 'قاعة رياضة' },
  },
  {
    slug: 'massage',
    icon: 'massage',
    label: { fr: 'Cabines de massage', ar: 'كبائن تدليك' },
  },
  {
    slug: 'coiffure',
    icon: 'salon',
    label: { fr: 'Salon de coiffure', ar: 'صالون حلاقة' },
  },
  {
    slug: 'parking',
    icon: 'parking',
    label: { fr: 'Parking', ar: 'موقف سيارات' },
  },
];
