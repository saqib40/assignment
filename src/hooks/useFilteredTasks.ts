import { useMemo } from 'react';
import { Task, TaskFilterOptions, TaskSortOptions } from '../types/task.types';
import { PRIORITY_MAP } from '../utils/priority.utils';
import dayjs from 'dayjs';

export const useFilteredTasks = (
  tasks: Task[],
  filters: TaskFilterOptions,
  sort: TaskSortOptions
) => {
  return useMemo(() => {
    return tasks
      .filter((task) => {
        // Status filter
        if (filters.status === 'completed' && !task.completed) return false;
        if (filters.status === 'incomplete' && task.completed) return false;

        // Priority filter
        if (filters.priority !== 'all' && task.priority !== filters.priority) return false;

        // Search query filter
        if (filters.searchQuery.trim()) {
          const query = filters.searchQuery.toLowerCase();
          const titleMatch = task.title.toLowerCase().includes(query);
          const descMatch = task.description?.toLowerCase().includes(query);
          if (!titleMatch && !descMatch) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const factor = sort.direction === 'asc' ? 1 : -1;

        if (sort.field === 'dueDate') {
          const timeA = dayjs(a.dueDate).valueOf();
          const timeB = dayjs(b.dueDate).valueOf();
          return (timeA - timeB) * factor;
        }

        if (sort.field === 'priority') {
          const rankA = PRIORITY_MAP[a.priority]?.rank || 0;
          const rankB = PRIORITY_MAP[b.priority]?.rank || 0;
          return (rankB - rankA) * factor; // Default higher priority first
        }

        if (sort.field === 'createdAt') {
          const timeA = dayjs(a.createdAt).valueOf();
          const timeB = dayjs(b.createdAt).valueOf();
          return (timeB - timeA) * factor; // Default newest first
        }

        return 0;
      });
  }, [tasks, filters, sort]);
};
