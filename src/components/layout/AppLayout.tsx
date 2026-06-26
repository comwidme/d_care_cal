import { NavLink, Outlet } from 'react-router-dom';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'flex flex-col items-center justify-center rounded-xl px-4 py-2 text-label-md transition-colors',
    isActive ? 'font-semibold text-primary' : 'text-on-surface-variant',
  ].join(' ');

export const AppLayout = () => (
  <div className="mx-auto flex min-h-dvh max-w-lg flex-col">
    <main className="flex-1 px-container pb-24 pt-4">
      <Outlet />
    </main>
    <nav
      aria-label="주요 메뉴"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-outline-variant/30 bg-surface-container-lowest/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-lg justify-around px-2 py-3">
        <NavLink to="/home" className={navLinkClass}>
          홈
        </NavLink>
        <NavLink to="/calendar" className={navLinkClass}>
          캘린더
        </NavLink>
        <NavLink to="/schedules/new" className={navLinkClass}>
          일정
        </NavLink>
        <NavLink to="/profile" className={navLinkClass}>
          프로필
        </NavLink>
      </div>
    </nav>
  </div>
);
