import {
  formatDateISO,
  formatMonthYear,
  getMonthGrid,
  isSameDay,
} from '@/lib/date/dateUtils';
import { getSchedulesForDate, hasScheduleOnDate } from '@/lib/schedule/filters';
import type { CareSchedule } from '@/types/careSchedule';

type MonthCalendarProps = {
  year: number;
  month: number;
  schedules: CareSchedule[];
  selectedDate: Date;
  today: Date;
  onSelectDate: (date: Date) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
};

const weekdayLabels = ['일', '월', '화', '수', '목', '금', '토'];

export const MonthCalendar = ({
  year,
  month,
  schedules,
  selectedDate,
  today,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
}: MonthCalendarProps) => {
  const grid = getMonthGrid(year, month);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onPrevMonth}
          className="rounded-lg px-3 py-2 text-primary"
          aria-label="이전 달"
        >
          ←
        </button>
        <h2 className="font-headline text-lg font-bold text-text-main">
          {formatMonthYear(year, month)}
        </h2>
        <button
          type="button"
          onClick={onNextMonth}
          className="rounded-lg px-3 py-2 text-primary"
          aria-label="다음 달"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-text-secondary">
        {weekdayLabels.map((label) => (
          <div key={label} className="py-1">
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {grid.map((date) => {
          const inMonth = date.getMonth() === month;
          const iso = formatDateISO(date);
          const selected = isSameDay(date, selectedDate);
          const isToday = isSameDay(date, today);
          const hasSchedule = hasScheduleOnDate(schedules, date);
          const daySchedules = getSchedulesForDate(schedules, date);
          const hasIncomplete = daySchedules.some((item) => !item.completed);

          return (
            <button
              key={iso}
              type="button"
              onClick={() => {
                onSelectDate(date);
              }}
              className={`flex min-h-12 flex-col items-center justify-center rounded-xl text-sm ${
                selected
                  ? 'bg-primary text-on-primary'
                  : inMonth
                    ? 'bg-surface-container-lowest text-text-main'
                    : 'text-text-secondary/50'
              } ${isToday && !selected ? 'ring-2 ring-primary/40' : ''}`}
            >
              <span>{date.getDate()}</span>
              {hasSchedule ? (
                <span
                  className={`mt-1 h-1.5 w-1.5 rounded-full ${
                    selected
                      ? 'bg-on-primary'
                      : hasIncomplete
                        ? 'bg-missed-alert'
                        : 'bg-primary'
                  }`}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
};
