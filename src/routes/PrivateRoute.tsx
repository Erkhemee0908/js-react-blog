import { useAuth } from '@/hooks/useAuth';
import { Navigate, Outlet } from 'react-router';

export default function PrivateRoute({
  redirectTo = '/sign-in',
}: {
  redirectTo?: string;
}) {
  const { user, loading } = useAuth();

  if (loading) return <p className="py-10 text-center">Loading...</p>;
  if (!user) return <Navigate to={redirectTo} replace />;

  return <Outlet />;
}
