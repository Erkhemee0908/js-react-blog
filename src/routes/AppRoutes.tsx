import MainLayout from '@/layouts/MainLayout';
import Article from '@/pages/Article';
import Articles from '@/pages/Articles';
import NotFound from '@/pages/NotFound';
import Profile from '@/pages/Profile';
import SignIn from '@/pages/SignIn';
import SignUp from '@/pages/SignUp';
import UserSettings from '@/pages/UserSettings';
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
        <Route path="sign-in" element={<SignIn />} />
        <Route path="settings" element={<UserSettings />} />
        <Route path="profile" element={<Profile />} />
        <Route path="profile/:username" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
