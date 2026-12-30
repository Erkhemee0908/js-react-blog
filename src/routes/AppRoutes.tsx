import MainLayout from '@/layouts/MainLayout';
import Article from '@/pages/Article';
import Articles from '@/pages/Articles';
import NotFound from '@/pages/NotFound';
import SignUp from '@/pages/SignUp';
import { Route, Routes } from 'react-router';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Articles />} />
        <Route path="articles">
          <Route index element={<Articles />} />
          <Route path=":slug" element={<Article />} />
        </Route>
        <Route path="sign-up" element={<SignUp />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
