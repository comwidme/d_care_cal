import { useMemo, useState } from 'react';
import {
  REPEAT_OPTIONS,
  SCHEDULE_TYPES,
  type RepeatOption,
  type ScheduleType,
} from '@/constants/schedule';
import type { CareSchedule } from '@/types/careSchedule';
import { isCareScheduleSavable } from '@/types/careSchedule';
import { Button } from '@/components/ui/Button';
import { HealthDisclaimer } from '@/components/ui/HealthDisclaimer';

type ScheduleFormProps = {
  initial?: Partial<CareSchedule>;
  submitLabel: string;
  onSubmit: (schedule: Omit<CareSchedule, 'id'> & { id?: string }) => void;
  onDelete?: () => void;
};

const fieldClass =
  'w-full rounded-2xl border border-outline-variant bg-surface-container-lowest px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';

export const ScheduleForm = ({
  initial,
  submitLabel,
  onSubmit,
  onDelete,
}: ScheduleFormProps) => {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [type, setType] = useState<ScheduleType>(initial?.type ?? '기타');
  const [date, setDate] = useState(initial?.date ?? '');
  const [repeat, setRepeat] = useState<RepeatOption>(initial?.repeat ?? '없음');
  const [memo, setMemo] = useState(initial?.memo ?? '');
  const [completed, setCompleted] = useState(initial?.completed ?? false);

  const draft = useMemo(
    (): Partial<CareSchedule> => ({
      title: title.trim(),
      type,
      date,
      repeat,
      memo: memo.trim() || undefined,
      completed,
    }),
    [title, type, date, repeat, memo, completed],
  );

  const canSubmit = isCareScheduleSavable(draft);

  const handleSubmit = () => {
    if (!isCareScheduleSavable(draft)) {
      return;
    }
    onSubmit({
      id: initial?.id,
      title: draft.title,
      type: draft.type ?? '기타',
      date: draft.date,
      repeat: draft.repeat ?? '없음',
      memo: draft.memo,
      completed: draft.completed ?? false,
    });
  };

  return (
    <form
      className="space-y-5 pb-24"
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit();
      }}
    >
      <label className="block space-y-1">
        <span className="text-sm font-medium text-text-secondary">
          제목 <span className="text-error">*</span>
        </span>
        <input
          className={fieldClass}
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
          }}
          placeholder="예: 심장사상충약"
          required
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm font-medium text-text-secondary">유형</span>
        <select
          className={fieldClass}
          value={type}
          onChange={(event) => {
            setType(event.target.value as ScheduleType);
          }}
        >
          {SCHEDULE_TYPES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="block space-y-1">
        <span className="text-sm font-medium text-text-secondary">
          날짜 <span className="text-error">*</span>
        </span>
        <input
          type="date"
          className={fieldClass}
          value={date}
          onChange={(event) => {
            setDate(event.target.value);
          }}
          required
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm font-medium text-text-secondary">반복</span>
        <select
          className={fieldClass}
          value={repeat}
          onChange={(event) => {
            setRepeat(event.target.value as RepeatOption);
          }}
        >
          {REPEAT_OPTIONS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="block space-y-1">
        <span className="text-sm font-medium text-text-secondary">메모</span>
        <textarea
          className={`${fieldClass} min-h-24 resize-none`}
          value={memo}
          onChange={(event) => {
            setMemo(event.target.value);
          }}
          placeholder="병원명, 준비물, 주의사항 등"
        />
      </label>

      <label className="flex items-center justify-between rounded-2xl border border-outline-variant bg-surface-container-lowest px-4 py-3">
        <span className="text-sm font-medium text-text-secondary">완료 여부</span>
        <input
          type="checkbox"
          checked={completed}
          onChange={(event) => {
            setCompleted(event.target.checked);
          }}
          className="h-5 w-5 accent-primary"
        />
      </label>

      <HealthDisclaimer />

      <Button type="submit" disabled={!canSubmit}>
        {submitLabel}
      </Button>

      {onDelete ? (
        <Button type="button" variant="danger" onClick={onDelete}>
          일정 삭제
        </Button>
      ) : null}
    </form>
  );
};
