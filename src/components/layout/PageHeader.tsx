import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type PageHeaderProps = {
  title: string;
  backTo?: string;
  action?: ReactNode;
};

export const PageHeader = ({ title, backTo, action }: PageHeaderProps) => (
  <header className="mb-6 flex items-center justify-between gap-3">
    <div className="flex min-w-0 items-center gap-2">
      {backTo ? (
        <Link
          to={backTo}
          className="shrink-0 rounded-lg px-1 py-1 text-primary"
          aria-label="뒤로 가기"
        >
          ←
        </Link>
      ) : null}
      <h1 className="truncate font-headline text-xl font-bold text-primary">
        {title}
      </h1>
    </div>
    {action}
  </header>
);
