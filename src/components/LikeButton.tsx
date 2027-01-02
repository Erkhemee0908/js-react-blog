import { setFavorite } from '@/api/articles';
import heart from '@/assets/heart.svg';
import { useAuth } from '@/hooks/useAuth';
import type { Article } from '@/types/article';
import { useState } from 'react';
import { useNavigate } from 'react-router';

export default function LikeButton({
  article,
  full = false,
}: {
  article: Article;
  full?: boolean;
}) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [updated, setUpdated] = useState<Article | null>(null);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const { favorited, favoritesCount } = updated ?? article;

  async function toggle() {
    if (!user) {
      navigate('/sign-in');
      return;
    }

    setPending(true);
    setFailed(false);
    try {
      const data = await setFavorite(user.token, article.slug, !favorited);
      setUpdated(data.article);
    } catch {
      setFailed(true);
    }
    setPending(false);
  }

  const style = full
    ? favorited
      ? 'border-brand text-brand'
      : 'border-brand bg-brand text-white'
    : `border-brand ${favorited ? 'bg-brand text-white' : 'text-brand'}`;

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={toggle}
        disabled={loading || pending}
        aria-pressed={favorited}
        aria-label={full ? undefined : `Like, ${favoritesCount} likes`}
        className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-xs disabled:cursor-default disabled:opacity-50 ${style}`}
      >
        {full ? (
          `${favorited ? 'Unfavorite' : 'Favorite'} article (${favoritesCount})`
        ) : (
          <>
            <img
              src={heart}
              alt=""
              className={`size-6 ${favorited ? 'brightness-0 invert' : ''}`}
            />
            {favoritesCount}
          </>
        )}
      </button>
      {failed && (
        <p role="alert" className="text-warning text-xs">
          Could not update. Try again.
        </p>
      )}
    </div>
  );
}
