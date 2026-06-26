import { Link } from 'react-router-dom';
import type { CareSchedule } from '@/types/careSchedule';
import { Card } from '@/components/ui/Card';

type ScheduleItemProps = {
  schedule: CareSchedule;
  onToggleComplete?: (scheduleId: string) => void;
  showLink?: boolean;
};

const ScheduleContent = ({ schedule }: { schedule: CareSchedule }) => (
  <>
    <p
      className={`font-medium text-text-main ${schedule.completed ? 'line-through' : ''}`}
    >
      {schedule.title}
    </p>
    <p className="mt-1 text-xs text-text-secondary">
      {schedule.type} · {schedule.date}
      {schedule.repeat !== '없음' ? ` · ${schedule.repeat}` : ''}
    </p>
    {schedule.memo ? (
      <p className="mt-2 text-sm text-text-secondary">{schedule.memo}</p>
    ) : null}
  </>
);

export const ScheduleItem = ({
  schedule,
  onToggleComplete,
  showLink = true,
}: ScheduleItemProps) => (
  <Card
    className={`flex items-start gap-3 ${schedule.completed ? 'opacity-60' : ''}`}
  >
    {onToggleComplete ? (
      <input
        type="checkbox"
        checked={schedule.completed}
        onChange={() => {
          onToggleComplete(schedule.id);
        }}
        onClick={(event) => {
          event.stopPropagation();
        }}
        className="mt-1 h-5 w-5 accent-primary"
        aria-label={`${schedule.title} 완료`}
      />
    ) : null}
    <div className="min-w-0 flex-1">
      {showLink ? (
        <Link to={`/schedules/${schedule.id}`} className="block">
          <ScheduleContent schedule={schedule} />
        </Link>
      ) : (
        <ScheduleContent schedule={schedule} />
      )}
    </div>
    <span
      className={`rounded-full px-2 py-0.5 text-xs ${
        schedule.completed
          ? 'bg-primary-container/20 text-primary'
          : 'bg-mint-soft text-primary'
      }`}
    >
      {schedule.completed ? '완료' : '미완료'}
    </span>
  </Card>
);
