/** The four room categories, with the copy and photography from the live site. */

import type { Localized } from './hotel';

export type RoomContent = {
  slug: string;
  name: Localized;
  description: Localized;
  surfaceM2: number;
  maxAdults: number;
  specifications: Localized[];
  images: string[];
  /** Full URL, mirroring Django's `Room.video_url`. */
  videoUrl?: string;
};

export const rooms: RoomContent[] = [
  {
    slug: 'chambre-standard',
    name: { fr: 'Chambre Standard', ar: 'غرفة مزدوجة بسريرين منفصلين' },
    description: {
      fr: 'Chambre double à deux lits séparés ou lit matrimonial, au décor moderne et lumineux, avec balcon privatif ouvert sur la ville.',
      ar: 'غرفة مزدوجة بسريرين منفصلين أو سرير مزدوج، بديكور عصري ومضيء، مع شرفة خاصة تطل على المدينة.',
    },
    surfaceM2: 22,
    maxAdults: 2,
    specifications: [
      { fr: 'Wifi', ar: 'ويفي' },
      { fr: 'TV via satellite', ar: 'تلفاز' },
      { fr: 'Minibar', ar: 'ميني بار' },
      { fr: 'Coffre-fort', ar: 'خزنة حديدية' },
      { fr: 'Téléphone', ar: 'هاتف' },
      { fr: 'Baignoire', ar: 'حوض استحمام' },
      { fr: 'Balcon', ar: 'شرفة' },
      { fr: 'Sèche-cheveux', ar: 'مجفف شعر' },
      { fr: 'Surface de 22 m²', ar: 'بمساحة 22م2' },
    ],
    images: [
      '/images/rooms/chambre-standard-1.jpg',
      '/images/rooms/chambre-standard-2.jpg',
      '/images/rooms/chambre-standard-3.jpg',
      '/images/rooms/chambre-standard-4.jpg',
    ],
    videoUrl: 'https://youtu.be/WmQBgkZrgCo',
  },
  {
    slug: 'suite-junior',
    name: { fr: 'Suite Junior', ar: 'جناح صغير' },
    description: {
      fr: "Une chambre à coucher prolongée par un salon privatif, pour les séjours qui demandent un peu plus d'espace et de calme.",
      ar: 'غرفة نوم يمتد إليها صالون خاص، للإقامات التي تتطلب مساحة وهدوءاً أكبر.',
    },
    surfaceM2: 39,
    maxAdults: 2,
    specifications: [
      { fr: 'Wifi haut débit', ar: 'اتصال ويفي عالي السرعة' },
      { fr: 'Une chambre à coucher', ar: 'غرفة نوم' },
      { fr: 'Un salon', ar: 'صالون' },
      { fr: 'Minibar', ar: 'ميني بار' },
      { fr: 'Salle de bain', ar: 'دوره المياه' },
      { fr: 'Surface de 39 m²', ar: 'بمساحة 39م2' },
    ],
    images: [
      '/images/rooms/suite-junior-1.jpg',
      '/images/rooms/suite-junior-2.jpg',
      '/images/rooms/suite-junior-3.jpg',
    ],
  },
  {
    slug: 'suite-executive',
    name: { fr: 'Suite Exécutive', ar: 'جناح خاص' },
    description: {
      fr: "Un vaste espace de vie séparé de la chambre, pensé pour les longs séjours d'affaires comme pour les escales prolongées.",
      ar: 'مساحة معيشة واسعة منفصلة عن غرفة النوم، مصممة للإقامات المهنية الطويلة.',
    },
    surfaceM2: 61,
    maxAdults: 3,
    specifications: [
      { fr: 'Wifi haut débit', ar: 'اتصال ويفي عالي السرعة' },
      { fr: 'Une chambre à coucher', ar: 'غرفة نوم' },
      { fr: 'Un salon', ar: 'صالون' },
      { fr: 'Minibar', ar: 'ميني بار' },
      { fr: 'Salle de bain', ar: 'دوره المياه' },
      { fr: 'Surface de 61 m²', ar: 'بمساحة 61م2' },
    ],
    images: [
      '/images/rooms/suite-executive-1.jpg',
      '/images/rooms/suite-executive-2.jpg',
      '/images/rooms/suite-executive-3.jpg',
      '/images/rooms/suite-executive-4.jpg',
    ],
  },
  {
    slug: 'suite-royale',
    name: { fr: 'Suite Royale', ar: 'جناح ملكي' },
    description: {
      fr: 'Chambre à coucher, salon et salle à manger : la plus vaste de nos suites, pour recevoir autant que pour séjourner.',
      ar: 'غرفة نوم وصالون وركن للأكل: أوسع أجنحتنا، للاستقبال والإقامة معاً.',
    },
    surfaceM2: 70,
    maxAdults: 4,
    specifications: [
      { fr: 'Wifi haut débit', ar: 'اتصال ويفي عالي السرعة' },
      { fr: 'Une chambre à coucher', ar: 'غرفة نوم' },
      { fr: 'Un salon', ar: 'صالون' },
      { fr: 'Salle à manger', ar: 'ركن للأكل' },
      { fr: 'Minibar', ar: 'ميني بار' },
      { fr: 'Salle de bain', ar: 'دوره المياه' },
      { fr: 'Surface de 70 m²', ar: 'بمساحة 70م2' },
    ],
    images: [
      '/images/rooms/suite-royale-1.jpg',
      '/images/rooms/suite-royale-2.jpg',
      '/images/rooms/suite-royale-3.jpg',
      '/images/rooms/suite-royale-4.jpg',
      '/images/rooms/suite-royale-5.jpg',
    ],
  },
];

export function getRoom(slug: string): RoomContent | undefined {
  return rooms.find((room) => room.slug === slug);
}
