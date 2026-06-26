import { calculateAgeLabel } from '@/lib/dog/age';
import type { DogProfile } from '@/types/dogProfile';
import { Card } from '@/components/ui/Card';

const genderLabel = (gender?: DogProfile['gender']) => {
  if (gender === 'male') return '수컷';
  if (gender === 'female') return '암컷';
  return null;
};

type DogSummaryCardProps = {
  profile: DogProfile;
  compact?: boolean;
};

export const DogSummaryCard = ({ profile, compact = false }: DogSummaryCardProps) => {
  const age = calculateAgeLabel(profile.birthDate);
  const gender = genderLabel(profile.gender);

  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-text-main">{profile.name}</h2>
          <p className="mt-1 text-sm text-text-secondary">
            {[profile.breed, age, gender].filter(Boolean).join(' · ') ||
              age}
          </p>
          {!compact && profile.weightKg !== undefined ? (
            <p className="mt-1 text-sm text-text-secondary">
              {profile.weightKg}kg
            </p>
          ) : null}
        </div>
        <span className="rounded-full bg-primary-container/20 px-2 py-1 text-xs font-medium text-primary">
          {age}
        </span>
      </div>
    </Card>
  );
};
