export type DogGender = 'male' | 'female';

export type DogProfile = {
  name: string;
  birthDate: string;
  breed?: string;
  gender?: DogGender;
  weightKg?: number;
  neutered?: boolean;
  healthNotes?: string;
};

export const isDogProfileComplete = (
  profile: Partial<DogProfile>,
): profile is Pick<DogProfile, 'name' | 'birthDate'> &
  Partial<Omit<DogProfile, 'name' | 'birthDate'>> =>
  Boolean(profile.name?.trim() && profile.birthDate?.trim());
