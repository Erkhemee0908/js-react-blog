import AuthorInfo from '@/components/AuthorInfo';
import TagList from '@/components/TagList';
import { useArticle } from '@/hooks/useArticles';
import Markdown from 'react-markdown';
import { useParams } from 'react-router';
// import { Link, useLocation, useParams } from 'react-router';

export default function Article() {
  const { slug = '' } = useParams();
  const { data, loading, error } = useArticle(slug);
  // const location = useLocation();
  // const backTo = location.state?.from ?? '/articles';
  const article = data?.article;

  return (
    <div className="flex flex-col gap-2.5 justify-start py-29.5">
      <section className="bg-dark py-10 text-white sm:py-14.5 px-2.5 sm:px-0">
        <div className="mx-auto max-w-195 flex flex-col gap-2.5 ">
          {/* <Link to={backTo} className="text-sm text-gray-300">
            ← Back to articles
          </Link> */}
          {article && (
            <>
              <h1 className="font-heading text-3xl font-bold leading-tight sm:text-[46px] sm:leading-10">
                {article.title}
              </h1>
              <AuthorInfo article={article} />
            </>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-195 pt-6 flex flex-col w-full gap-6 px-4 sm:px-1.5">
        {loading && <p>Loading...</p>}
        {error && (
          <p role="alert" className="text-red-600">
            {error}
          </p>
        )}

        {article && (
          <>
            <div className="prose max-w-none [--tw-prose-body:var(--color-dark)]">
              <Markdown>{article.body}</Markdown>
            </div>
            {article.tagList.length > 0 && <TagList tags={article.tagList} />}
            <div className="flex flex-wrap items-center justify-center gap-4 py-5.5">
              <AuthorInfo article={article} />
              <button
                type="button"
                disabled
                className="bg-brand rounded-lg px-4 py-2 text-xs text-white"
              >
                Favorite article
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
