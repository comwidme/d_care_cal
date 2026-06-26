import { Navigate, useNavigate } from 'react-router-dom';
import { DogProfileForm } from '@/components/profile/DogProfileForm';
import { PageHeader } from '@/components/layout/PageHeader';
import { useAppData } from '@/hooks/useAppData';

export const ProfileRegisterPage = () => {
  const navigate = useNavigate();
  const { profile, registerProfile } = useAppData();

  if (profile) {
    return <Navigate to="/home" replace />;
  }

  return (
    <div className="mx-auto min-h-dvh max-w-lg px-container py-6">
      <PageHeader title="반려견 프로필 등록" backTo="/" />
      <p className="mb-6 text-sm text-text-secondary">
        맞춤 케어 일정을 만들기 위해 반려견 정보를 입력해주세요.
      </p>
      <DogProfileForm
        submitLabel="프로필 저장하기"
        onSubmit={(nextProfile) => {
          registerProfile(nextProfile);
          void navigate('/home');
        }}
      />
    </div>
  );
};
