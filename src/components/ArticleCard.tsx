import AuthorInfo from '@/components/AuthorInfo';
import LikeButton from '@/components/LikeButton';
import TagList from '@/components/TagList';
import type { Article } from '@/types/article';
import { Link, useLocation } from 'react-router';

export default function ArticleCard({ article }: { article: Article }) {
  const location = useLocation();

  return (
    <article className="border-gray flex flex-col gap-2.5 rounded-lg border p-4 sm:px-5">
      <div className="flex items-center justify-between gap-3">
        <AuthorInfo article={article} />
        <LikeButton count={article.favoritesCount} />
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="font-heading text-2xl font-semibold leading-tight sm:text-[32px]">
          <Link
            to={`/articles/${article.slug}`}
            state={{ from: location.pathname + location.search }}
          >
            {article.title}
          </Link>
        </h2>
        <p className="text-gray">{article.description}</p>
        {article.tagList.length > 0 && <TagList tags={article.tagList} />}
      </div>
    </article>
  );
}
