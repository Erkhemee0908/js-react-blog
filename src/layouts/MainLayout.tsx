import { Link, Outlet } from 'react-router';

export default function MainLayout() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> | <Link to="/article">Article</Link>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}
