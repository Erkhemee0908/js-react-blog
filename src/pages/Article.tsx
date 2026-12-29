import { useArticle } from '@/hooks/useArticles';
import { formatDate } from '@/utils/formatDate';
import Markdown from 'react-markdown';
import { Link, useLocation, useParams } from 'react-router';

export default function Article() {
  const { slug = '' } = useParams();
  const { data, loading, error } = useArticle(slug);

  const location = useLocation();
  const backTo = location.state?.from ?? '/articles';

  return (
    <>
      <Link to={backTo}>← Back to articles</Link>
      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}

      {data && (
        <article>
          <h1>{data.article.title}</h1>
          <p>
            {data.article.author.username}, {formatDate(data.article.createdAt)}
          </p>
          <button type="button" disabled>
            ♡ {data.article.favoritesCount}
          </button>
          <br />
          <br />
          <div className="prose">
            <Markdown>{data.article.body}</Markdown>
          </div>
          <br />
          <ul>
            {data.article.tagList.map((tag) => (
              <li key={tag}>#{tag}</li>
            ))}
          </ul>
        </article>
      )}
    </>
  );
}
