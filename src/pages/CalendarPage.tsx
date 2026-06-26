import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MonthCalendar } from '@/components/calendar/MonthCalendar';
import { ScheduleItem } from '@/components/schedule/ScheduleItem';
import { PageHeader } from '@/components/layout/PageHeader';
import { useAppData } from '@/hooks/useAppData';
import {
  formatDateISO,
  formatDisplayDate,
  parseDateISO,
} from '@/lib/date/dateUtils';
import { getSchedulesForDate } from '@/lib/schedule/filters';

export const CalendarPage = () => {
  const { schedules, toggleScheduleComplete } = useAppData();
  const [searchParams] = useSearchParams();
  const today = new Date();

  const dateParam = searchParams.get('date');
  const initialSelected = dateParam ? parseDateISO(dateParam) : today;

  const [viewDate, setViewDate] = useState(
    () => new Date(initialSelected.getFullYear(), initialSelected.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(initialSelected);

  const selectedSchedules = useMemo(
    () => getSchedulesForDate(schedules, selectedDate),
    [schedules, selectedDate],
  );

  const goPrevMonth = () => {
    setViewDate(
      (current) => new Date(current.getFullYear(), current.getMonth() - 1, 1),
    );
  };

  const goNextMonth = () => {
    setViewDate(
      (current) => new Date(current.getFullYear(), current.getMonth() + 1, 1),
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="케어 캘린더"
        action={
          <Link
            to={`/schedules/new?date=${formatDateISO(selectedDate)}`}
            className="text-sm font-semibold text-primary"
          >
            + 일정
          </Link>
        }
      />

      <MonthCalendar
        year={viewDate.getFullYear()}
        month={viewDate.getMonth()}
        schedules={schedules}
        selectedDate={selectedDate}
        today={today}
        onSelectDate={setSelectedDate}
        onPrevMonth={goPrevMonth}
        onNextMonth={goNextMonth}
      />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-text-main">
          {formatDisplayDate(formatDateISO(selectedDate))} 일정
        </h2>
        {selectedSchedules.length === 0 ? (
          <p className="rounded-card bg-surface-container-low p-4 text-sm text-text-secondary">
            선택한 날짜에 일정이 없습니다.
          </p>
        ) : (
          <div className="space-y-3">
            {selectedSchedules.map((schedule) => (
              <ScheduleItem
                key={schedule.id}
                schedule={schedule}
                onToggleComplete={toggleScheduleComplete}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
