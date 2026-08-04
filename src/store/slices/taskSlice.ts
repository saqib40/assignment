import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TaskState, Task, TaskPriority, TaskStatusFilter, TaskSortOptions } from '../../types/task.types';
import { TaskService } from '../../services/task.service';

const initialState: TaskState = {
  tasks: [],
  filters: {
    status: 'all',
    priority: 'all',
    searchQuery: '',
  },
  sort: {
    field: 'dueDate',
    direction: 'asc',
  },
  loading: false,
  error: null,
};

export const fetchUserTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (userId: string, { rejectWithValue }) => {
    try {
      const tasks = await TaskService.fetchTasks(userId);
      return tasks;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to fetch tasks');
    }
  }
);

export const createNewTask = createAsyncThunk(
  'tasks/createTask',
  async (
    { userId, task }: { userId: string; task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed'> },
    { rejectWithValue }
  ) => {
    try {
      const createdTask = await TaskService.createTask(userId, task);
      return createdTask;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to create task');
    }
  }
);

export const updateExistingTask = createAsyncThunk(
  'tasks/updateTask',
  async (
    { userId, taskId, updates }: { userId: string; taskId: string; updates: Partial<Omit<Task, 'id' | 'createdAt'>> },
    { rejectWithValue }
  ) => {
    try {
      await TaskService.updateTask(userId, taskId, updates);
      return { taskId, updates };
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to update task');
    }
  }
);

export const toggleTaskCompletion = createAsyncThunk(
  'tasks/toggleCompletion',
  async (
    { userId, taskId, currentCompleted }: { userId: string; taskId: string; currentCompleted: boolean },
    { rejectWithValue }
  ) => {
    try {
      const nextCompleted = await TaskService.toggleTaskComplete(userId, taskId, currentCompleted);
      return { taskId, completed: nextCompleted };
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to toggle completion');
    }
  }
);

export const deleteExistingTask = createAsyncThunk(
  'tasks/deleteTask',
  async ({ userId, taskId }: { userId: string; taskId: string }, { rejectWithValue }) => {
    try {
      await TaskService.deleteTask(userId, taskId);
      return taskId;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to delete task');
    }
  }
);

export const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setTasks: (state, action: PayloadAction<Task[]>) => {
      const seen = new Set<string>();
      state.tasks = action.payload.filter((task) => {
        if (seen.has(task.id)) return false;
        seen.add(task.id);
        return true;
      });
      state.loading = false;
      state.error = null;
    },
    setStatusFilter: (state, action: PayloadAction<TaskStatusFilter>) => {
      state.filters.status = action.payload;
    },
    setPriorityFilter: (state, action: PayloadAction<TaskPriority | 'all'>) => {
      state.filters.priority = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.filters.searchQuery = action.payload;
    },
    setSortOptions: (state, action: PayloadAction<TaskSortOptions>) => {
      state.sort = action.payload;
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
      state.sort = initialState.sort;
    },
    clearTaskError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch
    builder.addCase(fetchUserTasks.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchUserTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
      state.loading = false;
      state.tasks = action.payload;
    });
    builder.addCase(fetchUserTasks.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Create
    builder.addCase(createNewTask.fulfilled, (state, action: PayloadAction<Task>) => {
      // The realtime subscription (setTasks) may already have added this task,
      // so drop any existing entry with the same id before prepending.
      state.tasks = [
        action.payload,
        ...state.tasks.filter((task) => task.id !== action.payload.id),
      ];
    });

    // Update
    builder.addCase(updateExistingTask.fulfilled, (state, action) => {
      const { taskId, updates } = action.payload;
      const index = state.tasks.findIndex((t) => t.id === taskId);
      if (index !== -1) {
        state.tasks[index] = { ...state.tasks[index], ...updates, updatedAt: new Date().toISOString() };
      }
    });

    // Toggle
    builder.addCase(toggleTaskCompletion.fulfilled, (state, action) => {
      const { taskId, completed } = action.payload;
      const task = state.tasks.find((t) => t.id === taskId);
      if (task) {
        task.completed = completed;
        task.updatedAt = new Date().toISOString();
      }
    });

    // Delete
    builder.addCase(deleteExistingTask.fulfilled, (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    });
  },
});

export const {
  setTasks,
  setStatusFilter,
  setPriorityFilter,
  setSearchQuery,
  setSortOptions,
  resetFilters,
  clearTaskError,
} = taskSlice.actions;

export default taskSlice.reducer;
