/** Restaurants, tea lounge, wellness centre and event spaces. */

import type { Localized } from './hotel';

export type ServiceCategory = 'restaurant' | 'tea_room' | 'wellness' | 'events';

export type ServiceContent = {
  slug: string;
  category: ServiceCategory;
  name: Localized;
  kicker: Localized;
  description: Localized;
  images: string[];
};

export const services: ServiceContent[] = [
  {
    slug: 'el-kheyma',
    category: 'restaurant',
    name: { fr: 'El Kheyma', ar: 'الخيمة' },
    kicker: { fr: 'Restaurant central', ar: 'المطعم المركزي' },
    description: {
      fr: "Le restaurant central, avec service de petit déjeuner continental en buffet et show cooking. Pour les groupes, un buffet est servi au déjeuner et au dîner, entre gastronomie internationale et locale.",
      ar: 'المطعم المركزي، مع خدمة فطور قاري على شكل بوفيه مع طهي مباشر. للمجموعات، يقدَّم بوفيه على الغداء والعشاء، بين المطبخ العالمي والمحلي.',
    },
    images: [
      '/images/dining/el-kheyma-1.jpg',
      '/images/dining/el-kheyma-2.jpg',
      '/images/dining/el-kheyma-3.jpg',
      '/images/dining/el-kheyma-4.jpg',
    ],
  },
  {
    slug: 'el-mayda',
    category: 'restaurant',
    name: { fr: 'El Mayda', ar: 'المائدة' },
    kicker: { fr: 'Restaurant à la carte', ar: 'مطعم حسب الطلب' },
    description: {
      fr: "Le restaurant à la carte : un voyage culinaire riche, une cuisine raffinée venue du monde entier, servie dans un cadre somptueux.",
      ar: 'المطعم حسب الطلب: رحلة طهوية غنية ومطبخ راقٍ من مختلف أنحاء العالم، في إطار فاخر.',
    },
    images: [
      '/images/dining/el-mayda-1.jpg',
      '/images/dining/el-mayda-2.jpg',
      '/images/dining/el-mayda-3.jpg',
    ],
  },
  {
    slug: 'sedrata',
    category: 'tea_room',
    name: { fr: 'Sedrata', ar: 'سدراتة' },
    kicker: { fr: 'Salon de thé', ar: 'صالون الشاي' },
    description: {
      fr: "Boissons chaudes et fraîches, jus pressés, cocktails, viennoiseries et gâteaux vous sont servis dans un cadre moderne d'un luxe irréprochable.",
      ar: 'مشروبات ساخنة وباردة وعصائر طازجة وكوكتيلات ومعجنات وحلويات تُقدَّم لكم في إطار عصري وفخم.',
    },
    images: [
      '/images/dining/sedrata-1.jpg',
      '/images/dining/sedrata-2.jpg',
    ],
  },
  {
    slug: 'spa',
    category: 'wellness',
    name: { fr: 'Centre de Spa', ar: 'مركز السبا' },
    kicker: { fr: 'Loisirs et bien-être', ar: 'الترفيه والاستجمام' },
    description: {
      fr: "Un hammam à vapeur, une salle de repos, une piscine couverte, une salle de fitness, deux cabines de massage et un salon de coiffure. À l'extérieur, une piscine semi-olympique bordée de transats et de parasols.",
      ar: 'حمام بخاري وقاعة استراحة ومسبح مغطى وقاعة رياضة وكبينتا تدليك وصالون حلاقة. وفي الخارج، مسبح شبه أولمبي محاط بكراسي الاستلقاء والمظلات.',
    },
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
    slug: 'evenementiel',
    category: 'events',
    name: { fr: 'Séminaires et réceptions', ar: 'الندوات والحفلات' },
    kicker: { fr: 'Événementiel', ar: 'المناسبات' },
    description: {
      fr: "Pour vos séminaires, fêtes et banquets, l'hôtel met à disposition des salles et des ateliers équipés de matériel de sonorisation et de projection de grande qualité, avec un confort acoustique garanti.",
      ar: 'لندواتكم وحفلاتكم ومآدبكم، يضع الفندق تحت تصرفكم قاعات وورشات مجهزة بمعدات صوت وعرض عالية الجودة مع راحة سمعية مضمونة.',
    },
    images: [
      '/images/events/salle-1.jpg',
      '/images/events/salle-2.jpg',
      '/images/events/salle-3.jpg',
      '/images/events/salle-4.jpg',
      '/images/events/salle-5.jpg',
      '/images/events/salle-6.jpg',
    ],
  },
];

export type EventHallContent = {
  slug: string;
  name: Localized;
  description: Localized;
  capacity: number | null;
  image: string;
};

export const eventHalls: EventHallContent[] = [
  {
    slug: 'salle-lyna',
    name: { fr: 'Salle LYNA', ar: 'قاعة لينا' },
    description: {
      fr: 'Une salle polyvalente pour vos séminaires, conférences et présentations.',
      ar: 'قاعة متعددة الاستعمالات لندواتكم ومؤتمراتكم وعروضكم.',
    },
    capacity: 230,
    image: '/images/events/salle-1.jpg',
  },
  {
    slug: 'salle-lella-krima',
    name: { fr: 'Salle LELLA KRIMA', ar: 'قاعة لالة كريمة' },
    description: {
      fr: 'Une salle des fêtes pour vos mariages, banquets et réceptions.',
      ar: 'قاعة حفلات لأعراسكم ومآدبكم واستقبالاتكم.',
    },
    capacity: 200,
    image: '/images/events/salle-3.jpg',
  },
  {
    slug: 'ateliers',
    name: { fr: 'Deux ateliers de travail', ar: 'ورشتا عمل' },
    description: {
      fr: 'Deux espaces de travail entièrement équipés, adaptés aux réunions en comité restreint.',
      ar: 'فضاءان للعمل مجهزان بالكامل، مناسبان للاجتماعات المصغرة.',
    },
    capacity: null,
    image: '/images/events/salle-4.jpg',
  },
];

export function getServicesByCategory(category: ServiceCategory): ServiceContent[] {
  return services.filter((service) => service.category === category);
}
