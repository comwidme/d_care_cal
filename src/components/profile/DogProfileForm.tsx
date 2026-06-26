import { useMemo, useState } from 'react';
import type { DogProfile, DogGender } from '@/types/dogProfile';
import { isDogProfileComplete } from '@/types/dogProfile';
import { Button } from '@/components/ui/Button';
import { HealthDisclaimer } from '@/components/ui/HealthDisclaimer';

type DogProfileFormProps = {
  initial?: Partial<DogProfile>;
  submitLabel: string;
  onSubmit: (profile: DogProfile) => void;
};

const fieldClass =
  'w-full rounded-2xl border border-outline-variant bg-surface-container-lowest px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';

export const DogProfileForm = ({
  initial,
  submitLabel,
  onSubmit,
}: DogProfileFormProps) => {
  const [name, setName] = useState(initial?.name ?? '');
  const [birthDate, setBirthDate] = useState(initial?.birthDate ?? '');
  const [breed, setBreed] = useState(initial?.breed ?? '');
  const [gender, setGender] = useState<DogGender | ''>(initial?.gender ?? '');
  const [weightKg, setWeightKg] = useState(
    initial?.weightKg !== undefined ? String(initial.weightKg) : '',
  );
  const [neutered, setNeutered] = useState(initial?.neutered ?? false);
  const [healthNotes, setHealthNotes] = useState(initial?.healthNotes ?? '');

  const draft = useMemo(
    (): Partial<DogProfile> => ({
      name: name.trim(),
      birthDate,
      breed: breed.trim() || undefined,
      gender: gender || undefined,
      weightKg: weightKg ? Number(weightKg) : undefined,
      neutered,
      healthNotes: healthNotes.trim() || undefined,
    }),
    [name, birthDate, breed, gender, weightKg, neutered, healthNotes],
  );

  const canSubmit = isDogProfileComplete(draft);

  const handleSubmit = () => {
    if (!isDogProfileComplete(draft)) {
      return;
    }
    onSubmit({
      name: draft.name,
      birthDate: draft.birthDate,
      breed: draft.breed,
      gender: draft.gender,
      weightKg: draft.weightKg,
      neutered: draft.neutered,
      healthNotes: draft.healthNotes,
    });
  };

  return (
    <form
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit();
      }}
    >
      <label className="block space-y-1">
        <span className="text-sm font-medium text-text-secondary">
          이름 <span className="text-error">*</span>
        </span>
        <input
          className={fieldClass}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
          placeholder="아이의 이름"
          required
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm font-medium text-text-secondary">
          생년월일 <span className="text-error">*</span>
        </span>
        <input
          type="date"
          className={fieldClass}
          value={birthDate}
          onChange={(event) => {
            setBirthDate(event.target.value);
          }}
          required
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm font-medium text-text-secondary">품종</span>
        <input
          className={fieldClass}
          value={breed}
          onChange={(event) => {
            setBreed(event.target.value);
          }}
          placeholder="예: 말티즈"
        />
      </label>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-text-secondary">성별</legend>
        <div className="flex gap-3">
          {(['male', 'female'] as const).map((value) => (
            <label
              key={value}
              className={`flex-1 cursor-pointer rounded-2xl border px-4 py-3 text-center text-sm ${
                gender === value
                  ? 'border-primary bg-primary-container/20 text-primary'
                  : 'border-outline-variant bg-surface-container-lowest'
              }`}
            >
              <input
                type="radio"
                name="gender"
                className="sr-only"
                checked={gender === value}
                onChange={() => {
                  setGender(value);
                }}
              />
              {value === 'male' ? '수컷' : '암컷'}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block space-y-1">
        <span className="text-sm font-medium text-text-secondary">체중 (kg)</span>
        <input
          type="number"
          min="0"
          step="0.1"
          className={fieldClass}
          value={weightKg}
          onChange={(event) => {
            setWeightKg(event.target.value);
          }}
          placeholder="0.0"
        />
      </label>

      <label className="flex items-center justify-between rounded-2xl border border-outline-variant bg-surface-container-lowest px-4 py-3">
        <span className="text-sm font-medium text-text-secondary">중성화 여부</span>
        <input
          type="checkbox"
          checked={neutered}
          onChange={(event) => {
            setNeutered(event.target.checked);
          }}
          className="h-5 w-5 accent-primary"
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm font-medium text-text-secondary">
          건강 특이사항
        </span>
        <textarea
          className={`${fieldClass} min-h-24 resize-none`}
          value={healthNotes}
          onChange={(event) => {
            setHealthNotes(event.target.value);
          }}
          placeholder="알레르기, 복용약, 주의사항 등"
        />
      </label>

      <HealthDisclaimer />

      <Button type="submit" disabled={!canSubmit}>
        {submitLabel}
      </Button>
    </form>
  );
};
