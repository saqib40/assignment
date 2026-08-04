import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isToday from 'dayjs/plugin/isToday';
import isTomorrow from 'dayjs/plugin/isTomorrow';

dayjs.extend(relativeTime);
dayjs.extend(isSameOrBefore);
dayjs.extend(isToday);
dayjs.extend(isTomorrow);

export const formatDate = (dateString: string, format = 'MMM D, YYYY'): string => {
  if (!dateString) return '';
  return dayjs(dateString).format(format);
};

export const formatRelativeDueDate = (dueDateString: string): { label: string; isOverdue: boolean } => {
  if (!dueDateString) return { label: '', isOverdue: false };

  const due = dayjs(dueDateString);
  const now = dayjs();

  if (due.isToday()) {
    return { label: 'Due Today', isOverdue: false };
  }
  
  if (due.isTomorrow()) {
    return { label: 'Due Tomorrow', isOverdue: false };
  }

  if (due.isBefore(now, 'day')) {
    return { label: `Overdue (${due.format('MMM D')})`, isOverdue: true };
  }

  return { label: `Due ${due.format('MMM D, YYYY')}`, isOverdue: false };
};

export const toISOString = (date?: Date | string): string => {
  return dayjs(date).toISOString();
};
