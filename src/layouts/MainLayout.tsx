import { Link, Outlet } from 'react-router';

export default function MainLayout() {
  return (
    <div className="text-dark min-h-screen font-sans">
      <header className="border-b border-gray-200">
        <nav className="mx-auto flex max-w-200 flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-2.5">
          <Link to="/" className="font-heading text-brand text-2xl font-bold">
            Realworld Blog
          </Link>
          <div className="flex gap-2">
            <Link to="/">
              <span className="py-2 px-1">Home</span>
            </Link>
            <Link to="/">
              <span className="py-2 px-1">Sign In</span>
            </Link>
            <Link to="/">
              <span className="py-2 px-1">Sign Up</span>
            </Link>
          </div>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
