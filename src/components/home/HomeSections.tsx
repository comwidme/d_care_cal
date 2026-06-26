import { Link } from 'react-router-dom';
import { formatWeekday, isSameDay } from '@/lib/date/dateUtils';
import type { CareSchedule } from '@/types/careSchedule';

type WeekScheduleStripProps = {
  weekSummary: { date: Date; iso: string; count: number }[];
  today: Date;
};

export const WeekScheduleStrip = ({
  weekSummary,
  today,
}: WeekScheduleStripProps) => (
  <div className="grid grid-cols-7 gap-2">
    {weekSummary.map(({ date, iso, count }) => {
      const isCurrentDay = isSameDay(date, today);
      return (
        <Link
          key={iso}
          to={`/calendar?date=${iso}`}
          className={`flex flex-col items-center rounded-xl px-1 py-2 text-center ${
            isCurrentDay
              ? 'border border-primary bg-primary-container/10'
              : 'bg-surface-container-lowest'
          }`}
        >
          <span className="text-xs text-text-secondary">{formatWeekday(date)}</span>
          <span className="text-sm font-semibold text-text-main">
            {date.getDate()}
          </span>
          {count > 0 ? (
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
          ) : (
            <span className="mt-1 h-1.5 w-1.5" />
          )}
        </Link>
      );
    })}
  </div>
);

export const MissedScheduleAlert = ({
  schedules,
}: {
  schedules: CareSchedule[];
}) => {
  if (schedules.length === 0) {
    return null;
  }

  return (
    <div className="rounded-card border border-missed-alert/30 border-l-4 border-l-missed-alert bg-error-container/30 p-4">
      <h3 className="font-semibold text-missed-alert">놓친 일정이 있어요</h3>
      <p className="mt-1 text-sm text-text-secondary">
        {schedules.length}개의 미완료 일정이 지났습니다.
      </p>
      <ul className="mt-3 space-y-1 text-sm text-text-main">
        {schedules.slice(0, 3).map((schedule) => (
          <li key={schedule.id}>
            · {schedule.title} ({schedule.date})
          </li>
        ))}
      </ul>
    </div>
  );
};
