import { TaskPriority } from '../types/task.types';
import { AppColors } from '../theme/colors';

export interface PriorityInfo {
  label: string;
  color: string;
  backgroundColor: string;
  rank: number;
}

export const PRIORITY_MAP: Record<TaskPriority, PriorityInfo> = {
  low: {
    label: 'Low',
    color: AppColors.priorityLow,
    backgroundColor: AppColors.priorityLowBg,
    rank: 1,
  },
  medium: {
    label: 'Medium',
    color: AppColors.priorityMedium,
    backgroundColor: AppColors.priorityMediumBg,
    rank: 2,
  },
  high: {
    label: 'High',
    color: AppColors.priorityHigh,
    backgroundColor: AppColors.priorityHighBg,
    rank: 3,
  },
};

export const getPriorityInfo = (priority: TaskPriority): PriorityInfo => {
  return PRIORITY_MAP[priority] || PRIORITY_MAP.medium;
};
