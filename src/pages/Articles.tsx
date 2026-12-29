import AuthorInfo from '@/components/AuthorInfo';
import LikeButton from '@/components/LikeButton';
import Pagination from '@/components/Pagination';
import TagList from '@/components/TagList';
import { useArticles, useTags } from '@/hooks/useArticles';
import { Link, useLocation, useSearchParams } from 'react-router';

const ARTICLE_LIMIT = 3;
const TAG_LIMIT = 5;
const CARD = 'rounded-lg border border-gray-400 p-4';

export default function Articles() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const page = Math.max(1, Math.floor(Number(searchParams.get('page'))) || 1);
  const { data, loading, error } = useArticles(page, ARTICLE_LIMIT);
  const { data: tagData } = useTags();

  return (
    <>
      <section className="bg-brand px-4 py-10 text-center text-white shadow-[inset_0_0_20px_rgba(0,0,0,0.2)] sm:py-12">
        <h1 className="font-heading text-4xl font-bold underline decoration-1 underline-offset-4 text-shadow-[1px_1px_8px_rgb(0_0_0/0.3)] sm:text-[56px]/16">
          Realworld Blog
        </h1>
        <p className="text-lg sm:text-2xl">A place to share your knowledge.</p>
      </section>

      <div className="mx-auto mt-5 max-w-208 flex flex-col gap-4 px-4 pb-12">
        {tagData && (
          <section className={CARD}>
            <h2 className="font-heading mb-3 font-bold">Popular tags</h2>
            <TagList limit={TAG_LIMIT} tags={tagData.tags} />
          </section>
        )}

        {loading && <p className="text-center">Loading...</p>}
        {error && (
          <p role="alert" className="text-center text-red-600">
            {error}
          </p>
        )}

        {data?.articles.map((article) => (
          <article
            key={article.slug}
            className={`${CARD} sm:px-5  flex flex-col gap-2.5`}
          >
            <div className="flex items-center justify-between gap-3">
              <AuthorInfo article={article} />
              <LikeButton count={article.favoritesCount} />
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-2xl font-semibold leading-tight sm:text-3xl">
                <Link
                  to={`/articles/${article.slug}`}
                  state={{ from: location.pathname + location.search }}
                >
                  {article.title}
                </Link>
              </h2>
              <p className="text-gray-400">{article.description}</p>
              {article.tagList.length > 0 && <TagList tags={article.tagList} />}
            </div>
          </article>
        ))}

        {data && (
          <Pagination
            page={page}
            totalPages={Math.ceil(data.articlesCount / ARTICLE_LIMIT)}
            onChange={(p) => {
              setSearchParams({ page: String(p) });
              window.scrollTo(0, 0);
            }}
          />
        )}
      </div>
    </>
  );
}
