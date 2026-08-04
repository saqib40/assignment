import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  fetchUserTasks,
  createNewTask,
  updateExistingTask,
  toggleTaskCompletion,
  deleteExistingTask,
  setStatusFilter,
  setPriorityFilter,
  setSearchQuery,
  setSortOptions,
  resetFilters,
} from '../store/slices/taskSlice';
import { Task, TaskPriority, TaskStatusFilter, TaskSortOptions } from '../types/task.types';

export const useTasks = () => {
  const dispatch = useAppDispatch();
  const { tasks, filters, sort, loading, error } = useAppSelector((state) => state.tasks);
  const currentUser = useAppSelector((state) => state.auth.currentUser);

  const userId = currentUser?.uid || 'demo-user';

  const loadTasks = useCallback(() => {
    return dispatch(fetchUserTasks(userId));
  }, [dispatch, userId]);

  const addTask = useCallback(
    (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed'>) => {
      return dispatch(createNewTask({ userId, task: taskData }));
    },
    [dispatch, userId]
  );

  const editTask = useCallback(
    (taskId: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
      return dispatch(updateExistingTask({ userId, taskId, updates }));
    },
    [dispatch, userId]
  );

  const toggleComplete = useCallback(
    (taskId: string, currentCompleted: boolean) => {
      return dispatch(toggleTaskCompletion({ userId, taskId, currentCompleted }));
    },
    [dispatch, userId]
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      return dispatch(deleteExistingTask({ userId, taskId }));
    },
    [dispatch, userId]
  );

  const updateStatusFilter = useCallback(
    (status: TaskStatusFilter) => {
      dispatch(setStatusFilter(status));
    },
    [dispatch]
  );

  const updatePriorityFilter = useCallback(
    (priority: TaskPriority | 'all') => {
      dispatch(setPriorityFilter(priority));
    },
    [dispatch]
  );

  const updateSearch = useCallback(
    (query: string) => {
      dispatch(setSearchQuery(query));
    },
    [dispatch]
  );

  const updateSort = useCallback(
    (options: TaskSortOptions) => {
      dispatch(setSortOptions(options));
    },
    [dispatch]
  );

  const clearAllFilters = useCallback(() => {
    dispatch(resetFilters());
  }, [dispatch]);

  return {
    tasks,
    filters,
    sort,
    loading,
    error,
    loadTasks,
    addTask,
    editTask,
    toggleComplete,
    deleteTask,
    updateStatusFilter,
    updatePriorityFilter,
    updateSearch,
    updateSort,
    clearAllFilters,
  };
};
