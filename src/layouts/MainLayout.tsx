import { Link, Outlet } from 'react-router';
import { useAuth } from '@/hooks/useAuth';
import newPostIcon from '@/assets/new-post.svg';
import settingsIcon from '@/assets/settings.svg';
import userIcon from '@/assets/user.svg';

type NavItem = { to: string; label: string; icon?: string };

const guestLinks: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/sign-in', label: 'Sign In' },
  { to: '/sign-up', label: 'Sign Up' },
];

const userLinks: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/new-article', label: 'New Post', icon: newPostIcon },
  { to: '/settings', label: 'Settings', icon: settingsIcon },
  { to: '/profile', label: 'Profile', icon: userIcon },
];

export default function MainLayout() {
  const { user, loading } = useAuth();
  const links = user ? userLinks : guestLinks;

  return (
    <div className="text-dark min-h-screen font-sans">
      <header className="border-b border-gray-200">
        <nav className="mx-auto flex max-w-200 flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-2.5">
          <Link to="/" className="font-heading text-brand text-2xl font-bold">
            Realworld Blog
          </Link>
          {!loading && (
            <div className="flex gap-2">
              {links.map(({ to, label, icon }) => (
                <Link
                  key={label}
                  to={to}
                  className="flex items-center gap-[6.5px] px-1 py-2"
                >
                  {icon && <img src={icon} alt="" className="size-6" />}
                  {label}
                </Link>
              ))}
            </div>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
