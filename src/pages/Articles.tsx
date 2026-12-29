import { useArticles } from '@/hooks/useArticles';
import { formatDate } from '@/utils/formatDate';
import { Link, useLocation, useSearchParams } from 'react-router';

const LIMIT = 10;

export default function Articles() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const page = Math.max(1, Math.floor(Number(searchParams.get('page'))) || 1);
  const { data, loading, error } = useArticles(page, LIMIT);

  if (loading) return <p>Loading...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (!data) return null;

  const totalPages = Math.ceil(data.articlesCount / LIMIT);

  return (
    <>
      <h1>Articles</h1>
      <ul>
        {data.articles.map((article) => (
          <li key={article.slug}>
            <Link
              to={`/articles/${article.slug}`}
              state={{ from: location.pathname + location.search }}
            >
              {article.title}
            </Link>
            <p>{article.description}</p>
            <small>
              {article.author.username}, {formatDate(article.createdAt)}
            </small>
          </li>
        ))}
      </ul>

      <button
        disabled={page <= 1}
        onClick={() => setSearchParams({ page: String(page - 1) })}
      >
        Previous
      </button>

      <span>
        {' '}
        Page {page} of {totalPages}{' '}
      </span>

      <button
        disabled={page >= totalPages}
        onClick={() => setSearchParams({ page: String(page + 1) })}
      >
        Next
      </button>
    </>
  );
}
