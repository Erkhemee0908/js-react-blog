import ArticleList from '@/components/ArticleList';
import PopularTags from '@/components/PopularTags';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import heart from '@/assets/heart.svg';
import userIcon from '@/assets/user.svg';
import { Link, Navigate, useParams, useSearchParams } from 'react-router';

export default function Profile() {
  const params = useParams();
  const { user, loading } = useAuth();
  const username = params.username ?? user?.username;

  if (!username) {
    if (loading) return <p className="py-10 text-center">Loading...</p>;
    return <Navigate to="/sign-in" replace />;
  }

  return (
    <ProfileView username={username} isOwn={user?.username === username} />
  );
}

function ProfileView({
  username,
  isOwn,
}: {
  username: string;
  isOwn: boolean;
}) {
  const [searchParams] = useSearchParams();
  const { data, error } = useProfile(username);
  const profile = data?.profile;
  const showFavorited = searchParams.get('tab') === 'favorited';

  const tabClass = (active: boolean) =>
    `border-b-2 px-4 py-1 ${
      active ? 'border-brand text-brand' : 'border-transparent text-gray'
    }`;

  return (
    <>
      <section className="bg-dark flex flex-col items-center gap-2 px-4 py-14.5 text-white">
        <div className="flex size-33 items-center justify-center overflow-hidden rounded-full bg-white">
          {profile && (
            <img
              src={profile.image || userIcon}
              alt=""
              className="size-full object-cover"
            />
          )}
        </div>
        <h1 className="font-heading text-[32px] font-semibold break-all">
          {username}
        </h1>
        {error && (
          <p role="alert" className="text-red-400">
            {error}
          </p>
        )}
        {profile && !isOwn && (
          <button
            type="button"
            disabled
            className="border-brand text-brand flex items-center gap-3 rounded-lg border px-4 py-2 text-lg"
          >
            <img src={heart} alt="" className="size-6" />
            {profile.following ? 'Unfollow' : 'Follow'}
          </button>
        )}
      </section>

      <div className="mx-auto mt-5 flex max-w-208 flex-col gap-4 px-4 pb-12">
        <nav className="flex gap-2.5 border-b border-gray-200 px-4">
          <Link to="." className={tabClass(!showFavorited)}>
            {isOwn ? 'My Articles' : 'Articles'}
          </Link>
          <Link to="?tab=favorited" className={tabClass(showFavorited)}>
            Favorited Articles
          </Link>
        </nav>
        <PopularTags />
        <ArticleList
          filter={
            showFavorited ? { favorited: username } : { author: username }
          }
        />
      </div>
    </>
  );
}
