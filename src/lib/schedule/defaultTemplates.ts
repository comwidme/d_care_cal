import {
  DEFAULT_TEMPLATE_LABELS,
  type DefaultTemplateLabel,
} from '@/constants/schedule';
import type { ScheduleType } from '@/constants/schedule';
import { addDays, formatDateISO } from '@/lib/date/dateUtils';
import type { CareSchedule } from '@/types/careSchedule';

const TEMPLATE_TYPE_MAP: Record<DefaultTemplateLabel, ScheduleType> = {
  예방접종: '예방접종',
  구충: '구충',
  미용: '미용',
  건강검진: '병원',
};

const TEMPLATE_OFFSET_DAYS: Record<DefaultTemplateLabel, number> = {
  예방접종: 7,
  구충: 14,
  미용: 21,
  건강검진: 28,
};

const createScheduleId = (): string => crypto.randomUUID();

export const createDefaultSchedules = (baseDate: Date): CareSchedule[] =>
  DEFAULT_TEMPLATE_LABELS.map((label) => ({
    id: createScheduleId(),
    title: label,
    type: TEMPLATE_TYPE_MAP[label],
    date: formatDateISO(addDays(baseDate, TEMPLATE_OFFSET_DAYS[label])),
    repeat: '없음' as const,
    completed: false,
  }));
