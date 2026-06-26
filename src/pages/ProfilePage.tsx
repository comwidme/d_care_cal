import { Link } from 'react-router-dom';
import { DogSummaryCard } from '@/components/profile/DogSummaryCard';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAppData } from '@/hooks/useAppData';
import { calculateAgeLabel } from '@/lib/dog/age';
import { formatDisplayDate } from '@/lib/date/dateUtils';

const genderLabel = (gender?: 'male' | 'female') => {
  if (gender === 'male') return '수컷';
  if (gender === 'female') return '암컷';
  return '-';
};

export const ProfilePage = () => {
  const { profile } = useAppData();

  if (!profile) {
    return null;
  }

  return (
    <div>
      <PageHeader
        title="반려견 프로필"
        action={
          <Link to="/profile/edit" className="text-sm font-semibold text-primary">
            수정
          </Link>
        }
      />
      <div className="space-y-4">
        <DogSummaryCard profile={profile} />

        <Card className="space-y-3">
          <h2 className="font-semibold text-text-main">기본 정보</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-text-secondary">생년월일</dt>
              <dd>{formatDisplayDate(profile.birthDate)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-text-secondary">나이</dt>
              <dd>{calculateAgeLabel(profile.birthDate)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-text-secondary">품종</dt>
              <dd>{profile.breed ?? '-'}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-text-secondary">성별</dt>
              <dd>{genderLabel(profile.gender)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-text-secondary">체중</dt>
              <dd>
                {profile.weightKg !== undefined ? `${String(profile.weightKg)}kg` : '-'}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-text-secondary">중성화</dt>
              <dd>{profile.neutered ? '완료' : '미완료'}</dd>
            </div>
          </dl>
        </Card>

        <Card className="space-y-2">
          <h2 className="font-semibold text-text-main">건강 특이사항</h2>
          <p className="text-sm leading-relaxed text-text-secondary">
            {profile.healthNotes?.trim() || '등록된 특이사항이 없습니다.'}
          </p>
        </Card>

        <Link to="/profile/edit">
          <Button variant="secondary">프로필 수정하기</Button>
        </Link>
      </div>
    </div>
  );
};
