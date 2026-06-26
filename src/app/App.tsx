import { RouterProvider } from 'react-router-dom';
import { AppDataProvider } from '@/context/AppDataContext';
import { router } from '@/app/routes';

export const App = () => (
  <AppDataProvider>
    <RouterProvider router={router} />
  </AppDataProvider>
);
