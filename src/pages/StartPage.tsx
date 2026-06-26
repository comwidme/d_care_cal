import { Navigate } from 'react-router-dom';
import { useAppData } from '@/hooks/useAppData';
import { Link } from 'react-router-dom';

export const StartPage = () => {
  const { profile } = useAppData();

  if (profile) {
    return <Navigate to="/home" replace />;
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col px-container py-8">
      <header className="mb-8">
        <p className="font-headline text-xl font-bold text-primary">
          댕케어 캘린더
        </p>
      </header>
      <section className="flex flex-1 flex-col justify-center gap-6">
        <h1 className="font-headline text-2xl font-bold leading-tight text-text-main">
          우리 강아지 케어 일정,
          <br />
          이제 놓치지 마세요.
        </h1>
        <p className="leading-relaxed text-text-secondary">
          오늘 해야 할 반려견 케어와 놓친 일정을 홈에서 바로 확인하고 완료
          체크할 수 있어요.
        </p>
        <ul className="space-y-2 text-sm text-text-secondary">
          <li>· 프로필 등록 후 기본 케어 일정 자동 생성</li>
          <li>· 오늘 할 일과 놓친 일정 분리 표시</li>
          <li>· 캘린더에서 전체 일정 확인</li>
        </ul>
      </section>
      <Link
        to="/profile/register"
        className="mt-8 flex h-14 items-center justify-center rounded-2xl bg-primary font-semibold text-on-primary"
      >
        시작하기
      </Link>
    </div>
  );
};
