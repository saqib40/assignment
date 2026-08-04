export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string; // ISO string
  priority: TaskPriority;
  completed: boolean;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}

export type TaskStatusFilter = 'all' | 'incomplete' | 'completed';

export interface TaskFilterOptions {
  status: TaskStatusFilter;
  priority: TaskPriority | 'all';
  searchQuery: string;
}

export type TaskSortDirection = 'asc' | 'desc';

export interface TaskSortOptions {
  field: 'dueDate' | 'priority' | 'createdAt';
  direction: TaskSortDirection;
}

export interface TaskState {
  tasks: Task[];
  filters: TaskFilterOptions;
  sort: TaskSortOptions;
  loading: boolean;
  error: string | null;
}
