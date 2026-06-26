import { Navigate, Outlet } from 'react-router-dom';
import { useAppData } from '@/hooks/useAppData';

export const RequireProfile = () => {
  const { profile } = useAppData();

  if (!profile) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
