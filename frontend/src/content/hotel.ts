/**
 * Hotel facts, sourced from lynatelpalace.com and the Google Maps listing.
 *
 * This module is the temporary content source so the site renders before the
 * Django API is live. Each page reads from here; swapping to `lib/api/*` later
 * is a one-line change per page.
 */

export type Localized = { fr: string; ar: string };

export const IMAGE_HOST = '';

/**
 * Photography lives in /public/images. Kept as a function so pointing at the
 * Django media host later is a one-line change here.
 */
export function img(path: string): string {
  return `${IMAGE_HOST}${path}`;
}

export const hotel = {
  name: 'Lynatel Palace',
  stars: 4,

  tagline: {
    fr: 'Le flambeau du Sud-Est algérien',
    ar: 'منارة الجنوب الشرقي الجزائري',
  } satisfies Localized,

  intro: {
    fr: "L'hôtel se situe au centre de la ville d'Ouargla, sur la route principale, limitrophe d'une grande palmeraie à perte de vue.",
    ar: 'يقع الفندق في وسط مدينة ورقلة على الطريق الرئيسي، بمحاذاة واحة نخيل شاسعة تمتد على مد البصر.',
  } satisfies Localized,

  about: {
    fr: "Lynatel Palace est un hôtel quatre étoiles situé en plein cœur de la wilaya d'Ouargla, sur le grand boulevard. Limitrophe d'une grande palmeraie, il est le flambeau de la région du Sud-Est algérien. Il assure des prestations et services variés qui sauront satisfaire vos exigences dans un cadre luxueux et somptueux.",
    ar: 'لينتال بالاس فندق من فئة أربع نجوم يقع في قلب ولاية ورقلة على الشارع الكبير. يجاور واحة نخيل واسعة، وهو منارة منطقة الجنوب الشرقي الجزائري، ويقدم خدمات متنوعة ترقى إلى تطلعاتكم في إطار فاخر.',
  } satisfies Localized,

  aboutRooms: {
    fr: 'Des chambres et des suites de différentes catégories, confortables, au décor moderne et dotées de toutes les facilités : wifi, minibar, coffre-fort, télévision par satellite.',
    ar: 'غرف وأجنحة من فئات مختلفة، مريحة بديكور عصري ومجهزة بكل التسهيلات: واي فاي، ميني بار، خزنة، تلفاز عبر الأقمار الصناعية.',
  } satisfies Localized,

  aboutDining: {
    fr: 'Pour votre voyage culinaire, une cuisine locale, méditerranéenne et internationale, ainsi que boissons chaudes, froides et cocktails, vous sont proposées à travers le restaurant à la carte, le restaurant central et le salon de thé.',
    ar: 'لرحلتكم الطهوية: مطبخ محلي ومتوسطي وعالمي، ومشروبات ساخنة وباردة وكوكتيلات، عبر المطعم حسب الطلب والمطعم المركزي وصالون الشاي.',
  } satisfies Localized,

  aboutEvents: {
    fr: "Pour vos séminaires et événements, l'hôtel dispose d'une grande salle polyvalente, d'une salle des fêtes et de deux ateliers de travail avec équipements de projection et de sonorisation modernes, et une correction acoustique selon les normes internationales.",
    ar: 'لندواتكم ومناسباتكم، يوفر الفندق قاعة متعددة الاستعمالات وقاعة حفلات وورشتي عمل مع تجهيزات عرض وصوت حديثة وعزل صوتي وفق المعايير الدولية.',
  } satisfies Localized,

  aboutWellness: {
    fr: "Pour votre bien-être et vos loisirs, Lynatel Palace vous propose un centre de spa doté d'un hammam à vapeur, d'une salle de repos, d'une salle de fitness, d'une piscine couverte, de cabines de massage et d'un salon de coiffure. En plus d'une grande piscine extérieure semi-olympique avec parasols et transats. L'hôtel dispose également d'un parking.",
    ar: 'من أجل راحتكم، يقترح عليكم لينتال بالاس مركز سبا يضم حماماً بخارياً وقاعة استراحة وقاعة رياضة ومسبحاً مغطى وكبائن تدليك وصالون حلاقة، إضافة إلى مسبح خارجي شبه أولمبي بمظلات وكراسي استلقاء. كما يتوفر الفندق على موقف سيارات.',
  } satisfies Localized,

  /** Verified against the Google Maps listing for "Hôtel Lynatel". */
  address: {
    street: 'Avenue 1er Novembre 1954',
    city: 'Ouargla',
    postalCode: '30000',
    country: { fr: 'Algérie', ar: 'الجزائر' } satisfies Localized,
  },

  coordinates: { lat: 31.9421324, lng: 5.3046121 },

  googleMapsUrl: 'https://maps.app.goo.gl/yWSEwyua1FUrWspr9',

  /** Figures published on the presentation page. */
  stats: [
    {
      value: '12 125 m²',
      label: { fr: 'Superficie du terrain', ar: 'مساحة الأرض' } satisfies Localized,
    },
    {
      value: '15 320 m²',
      label: { fr: 'Espace bâti', ar: 'المساحة المبنية' } satisfies Localized,
    },
    {
      value: 'R+4',
      label: { fr: 'Rez-de-chaussée et quatre étages', ar: 'طابق أرضي وأربعة طوابق' } satisfies Localized,
    },
    {
      value: '4',
      label: { fr: 'Catégories de chambres', ar: 'فئات الغرف' } satisfies Localized,
    },
  ],

  media: {
    heroBanner: '/images/banners/hero.jpg',
    aboutBanner: '/images/banners/about.jpg',
    aboutImages: [
      '/images/hotel/hotel-1.jpg',
      '/images/hotel/hotel-2.jpg',
      '/images/hotel/hotel-3.jpg',
    ],
    tourVideoUrl: 'https://youtu.be/XiA8qGZAn6E',
  },
} as const;

export const contact = {
  email: 'commercial@lynatelpalace.com',
  phones: ['029 71 43 43', '029 71 42 42', '029 71 70 00', '029 71 90 00'],
  mobile: '0670 33 22 93',
  fax: '029 71 31 16',
  facebook: 'https://www.facebook.com/lynatel.palace',
  instagram: 'https://www.instagram.com/lynatel.palace',
} as const;

/** Strips spaces so the value is usable in a tel: href. */
export function telHref(value: string): string {
  return `tel:${value.replace(/\s/g, '')}`;
}
