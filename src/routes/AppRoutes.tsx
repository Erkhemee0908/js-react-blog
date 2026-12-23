import MainLayout from '@/layouts/MainLayout';
import About from '@/pages/About';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import { Route, Routes } from 'react-router';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
