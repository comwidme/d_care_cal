import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { RequireProfile } from '@/components/routing/RequireProfile';
import { CalendarPage } from '@/pages/CalendarPage';
import { HomePage } from '@/pages/HomePage';
import { ProfileEditPage } from '@/pages/ProfileEditPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { ProfileRegisterPage } from '@/pages/ProfileRegisterPage';
import { ScheduleFormPage } from '@/pages/ScheduleFormPage';
import { StartPage } from '@/pages/StartPage';

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <StartPage />,
    },
    {
      path: '/profile/register',
      element: <ProfileRegisterPage />,
    },
    {
      element: <RequireProfile />,
      children: [
        {
          path: '/schedules/new',
          element: <ScheduleFormPage />,
        },
        {
          path: '/schedules/:scheduleId',
          element: <ScheduleFormPage />,
        },
        {
          path: '/profile/edit',
          element: <ProfileEditPage />,
        },
        {
          element: <AppLayout />,
          children: [
            { path: '/home', element: <HomePage /> },
            { path: '/calendar', element: <CalendarPage /> },
            { path: '/profile', element: <ProfilePage /> },
          ],
        },
      ],
    },
    {
      path: '*',
      element: <Navigate to="/" replace />,
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
