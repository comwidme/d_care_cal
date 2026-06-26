export const SCHEDULE_TYPES = [
  '예방접종',
  '구충',
  '미용',
  '병원',
  '약',
  '산책',
  '기타',
] as const;

export type ScheduleType = (typeof SCHEDULE_TYPES)[number];

export const REPEAT_OPTIONS = ['없음', '매주', '매월'] as const;

export type RepeatOption = (typeof REPEAT_OPTIONS)[number];

/** 프로필 최초 저장 시 자동 생성되는 기본 일정 템플릿 (PRD Feature 2) */
export const DEFAULT_TEMPLATE_LABELS = [
  '예방접종',
  '구충',
  '미용',
  '건강검진',
] as const;

export type DefaultTemplateLabel = (typeof DEFAULT_TEMPLATE_LABELS)[number];
