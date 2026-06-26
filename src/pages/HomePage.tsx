import { Link } from 'react-router-dom';
import { DogSummaryCard } from '@/components/profile/DogSummaryCard';
import {
  MissedScheduleAlert,
  WeekScheduleStrip,
} from '@/components/home/HomeSections';
import { ScheduleItem } from '@/components/schedule/ScheduleItem';
import { PageHeader } from '@/components/layout/PageHeader';
import { useAppData } from '@/hooks/useAppData';
import {
  getMissedSchedules,
  getTodaySchedules,
  getWeekScheduleSummary,
} from '@/lib/schedule/filters';

export const HomePage = () => {
  const { profile, schedules, toggleScheduleComplete } = useAppData();
  const today = new Date();

  if (!profile) {
    return null;
  }

  const todaySchedules = getTodaySchedules(schedules, today);
  const missedSchedules = getMissedSchedules(schedules, today);
  const weekSummary = getWeekScheduleSummary(schedules, today);

  return (
    <div className="space-y-6">
      <PageHeader title="댕케어 캘린더" />

      <DogSummaryCard profile={profile} />

      <MissedScheduleAlert schedules={missedSchedules} />

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-main">오늘 할 일</h2>
          <span className="text-sm font-medium text-primary">
            {todaySchedules.filter((item) => !item.completed).length}개 남음
          </span>
        </div>
        {todaySchedules.length === 0 ? (
          <p className="rounded-card bg-surface-container-low p-4 text-sm text-text-secondary">
            오늘 예정된 일정이 없습니다.
          </p>
        ) : (
          <div className="space-y-3">
            {todaySchedules.map((schedule) => (
              <ScheduleItem
                key={schedule.id}
                schedule={schedule}
                onToggleComplete={toggleScheduleComplete}
              />
            ))}
          </div>
        )}
      </section>

      {missedSchedules.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-missed-alert">놓친 일정</h2>
          <div className="space-y-3">
            {missedSchedules.map((schedule) => (
              <ScheduleItem
                key={schedule.id}
                schedule={schedule}
                onToggleComplete={toggleScheduleComplete}
              />
            ))}
          </div>
        </section>
      ) : null}

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-main">이번 주 일정</h2>
          <Link to="/calendar" className="text-sm font-medium text-primary">
            캘린더 보기
          </Link>
        </div>
        <WeekScheduleStrip weekSummary={weekSummary} today={today} />
      </section>
    </div>
  );
};
