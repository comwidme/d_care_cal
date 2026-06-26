import { Navigate, useNavigate } from 'react-router-dom';
import { DogProfileForm } from '@/components/profile/DogProfileForm';
import { PageHeader } from '@/components/layout/PageHeader';
import { useAppData } from '@/hooks/useAppData';

export const ProfileEditPage = () => {
  const navigate = useNavigate();
  const { profile, updateProfile } = useAppData();

  if (!profile) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="mx-auto min-h-dvh max-w-lg px-container py-6">
      <PageHeader title="프로필 수정" backTo="/profile" />
      <DogProfileForm
        initial={profile}
        submitLabel="변경사항 저장"
        onSubmit={(nextProfile) => {
          updateProfile(nextProfile);
          void navigate('/profile');
        }}
      />
    </div>
  );
};
