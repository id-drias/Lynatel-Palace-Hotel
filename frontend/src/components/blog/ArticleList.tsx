import { ArticleCard } from './ArticleCard';
import type { ArticleContent } from '@/content/articles';

export function ArticleList({ articles }: { articles: ArticleContent[] }) {
  return (
    <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
}
