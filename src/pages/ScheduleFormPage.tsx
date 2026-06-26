import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ScheduleForm } from '@/components/schedule/ScheduleForm';
import { PageHeader } from '@/components/layout/PageHeader';
import { useAppData } from '@/hooks/useAppData';
import { formatDateISO } from '@/lib/date/dateUtils';
import type { CareSchedule } from '@/types/careSchedule';

export const ScheduleFormPage = () => {
  const navigate = useNavigate();
  const { scheduleId } = useParams();
  const [searchParams] = useSearchParams();
  const { schedules, addSchedule, updateSchedule, deleteSchedule } = useAppData();

  const existing = scheduleId
    ? schedules.find((item) => item.id === scheduleId)
    : undefined;

  if (scheduleId && !existing) {
    return <Navigate to="/calendar" replace />;
  }

  const isEdit = Boolean(existing);
  const defaultDate = searchParams.get('date') ?? formatDateISO(new Date());

  const handleSubmit = (
    payload: Omit<CareSchedule, 'id'> & { id?: string },
  ) => {
    if (isEdit && existing) {
      updateSchedule({
        ...existing,
        title: payload.title,
        type: payload.type,
        date: payload.date,
        repeat: payload.repeat,
        memo: payload.memo,
        completed: payload.completed,
      });
    } else {
      addSchedule({
        id: crypto.randomUUID(),
        title: payload.title,
        type: payload.type,
        date: payload.date,
        repeat: payload.repeat,
        memo: payload.memo,
        completed: payload.completed,
      });
    }
    void navigate('/calendar');
  };

  const handleDelete = () => {
    if (!existing) {
      return;
    }
    deleteSchedule(existing.id);
    void navigate('/calendar');
  };

  return (
    <div className="mx-auto min-h-dvh max-w-lg px-container py-6">
      <PageHeader
        title={isEdit ? '일정 수정' : '일정 등록'}
        backTo="/calendar"
      />
      <ScheduleForm
        initial={
          existing ?? {
            date: defaultDate,
            type: '기타',
            repeat: '없음',
            completed: false,
          }
        }
        submitLabel={isEdit ? '변경사항 저장' : '일정 저장'}
        onSubmit={handleSubmit}
        onDelete={isEdit ? handleDelete : undefined}
      />
    </div>
  );
};
