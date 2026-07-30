/** News and events published by the hotel. */

import type { Localized } from './hotel';

export type ArticleContent = {
  slug: string;
  title: Localized;
  excerpt: Localized;
  body: Localized;
  publishedAt: string;
  cover: string;
};

export const articles: ArticleContent[] = [
  {
    slug: 'inauguration-lynatel-palace',
    title: {
      fr: "La cérémonie d'inauguration de l'hôtel Lynatel Palace par le Ministre du Tourisme",
      ar: 'مراسم تدشين فندق لينتال بالاس من طرف وزير السياحة',
    },
    excerpt: {
      fr: "L'hôtel Lynatel Palace a été inauguré en présence du Ministre du Tourisme et de l'Artisanat.",
      ar: 'تم تدشين فندق لينتال بالاس بحضور وزير السياحة والصناعة التقليدية.',
    },
    body: {
      fr: "L'hôtel Lynatel Palace a officiellement ouvert ses portes lors d'une cérémonie d'inauguration présidée par le Ministre du Tourisme et de l'Artisanat, en présence des autorités locales de la wilaya d'Ouargla.",
      ar: 'فتح فندق لينتال بالاس أبوابه رسمياً خلال حفل تدشين ترأسه وزير السياحة والصناعة التقليدية، بحضور السلطات المحلية لولاية ورقلة.',
    },
    publishedAt: '2024-02-28',
    cover: '/images/blog/inauguration.png',
  },
];

export function getArticle(slug: string): ArticleContent | undefined {
  return articles.find((article) => article.slug === slug);
}
