import type { Article } from '@/types/article';
import { formatDate } from '@/utils/formatDate';
import user from '@/assets/user.svg';

export default function AuthorInfo({ article }: { article: Article }) {
  const { username, image } = article.author;

  return (
    <div className="flex items-center gap-3">
      {image ? (
        <img src={image} alt="" className="size-7 rounded-full object-cover" />
      ) : (
        <img src={user} alt="" className="size-6" />
      )}
      <div className="leading-tight">
        <p className="text-brand font-semibold text-base">{username}</p>
        <p className="text-xs text-gray-400">{formatDate(article.createdAt)}</p>
      </div>
    </div>
  );
}
