import ArticleCard from '@/components/ArticleCard';
import Pagination from '@/components/Pagination';
import { useArticles } from '@/hooks/useArticles';
import type { ArticleFilter } from '@api/articles';
import { useSearchParams } from 'react-router';

const ARTICLE_LIMIT = 3;

export default function ArticleList({ filter }: { filter?: ArticleFilter }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Math.floor(Number(searchParams.get('page'))) || 1);
  const { data, loading, error } = useArticles(page, ARTICLE_LIMIT, filter);

  function changePage(next: number) {
    setSearchParams((params) => {
      params.set('page', String(next));
      return params;
    });
    window.scrollTo(0, 0);
  }

  return (
    <>
      {loading && <p className="text-center">Loading...</p>}
      {error && (
        <p role="alert" className="text-center text-red-600">
          {error}
        </p>
      )}
      {data?.articles.length === 0 && (
        <p className="text-gray text-center">No articles yet.</p>
      )}

      {data?.articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}

      {data && (
        <Pagination
          page={page}
          totalPages={Math.ceil(data.articlesCount / ARTICLE_LIMIT)}
          onChange={changePage}
        />
      )}
    </>
  );
}
