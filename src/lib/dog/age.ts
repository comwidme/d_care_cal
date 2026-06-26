import { parseDateISO } from '@/lib/date/dateUtils';

export const calculateAgeLabel = (birthDate: string, reference = new Date()): string => {
  const birth = parseDateISO(birthDate);
  let years = reference.getFullYear() - birth.getFullYear();
  let months = reference.getMonth() - birth.getMonth();

  if (
    reference.getMonth() < birth.getMonth() ||
    (reference.getMonth() === birth.getMonth() &&
      reference.getDate() < birth.getDate())
  ) {
    years -= 1;
    months += 12;
  }

  if (reference.getDate() < birth.getDate()) {
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  if (years >= 1) {
    return `${String(years)}살`;
  }

  if (months >= 1) {
    return `${String(months)}개월`;
  }

  return '1개월 미만';
};
