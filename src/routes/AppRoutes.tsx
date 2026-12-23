import MainLayout from '@/layouts/MainLayout';
import Article from '@/pages/Article';
import Articles from '@/pages/Articles';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import { Route, Routes } from 'react-router';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="article">
          <Route index element={<Articles />} />
          <Route path=":slug" element={<Article />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
