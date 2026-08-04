import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
} from '@firebase/firestore';
import { db } from './firebase';
import { Task, TaskPriority } from '../types/task.types';
import { getReadableErrorMessage } from '../utils/error.utils';

export const TaskService = {
  getTaskCollectionRef(userId: string) {
    return collection(db, 'users', userId, 'tasks');
  },

  async fetchTasks(userId: string): Promise<Task[]> {
    try {
      const tasksRef = this.getTaskCollectionRef(userId);
      const q = query(tasksRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const tasks: Task[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        tasks.push({
          id: docSnap.id,
          title: data.title || '',
          description: data.description || '',
          dueDate: data.dueDate || new Date().toISOString(),
          priority: (data.priority as TaskPriority) || 'medium',
          completed: Boolean(data.completed),
          createdAt: data.createdAt ? new Date(data.createdAt).toISOString() : new Date().toISOString(),
          updatedAt: data.updatedAt ? new Date(data.updatedAt).toISOString() : new Date().toISOString(),
        });
      });
      return tasks;
    } catch (error: any) {
      throw new Error(getReadableErrorMessage(error));
    }
  },

  async createTask(userId: string, taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed'>): Promise<Task> {
    const now = new Date().toISOString();
    try {
      const tasksRef = this.getTaskCollectionRef(userId);
      const docRef = await addDoc(tasksRef, {
        ...taskData,
        completed: false,
        createdAt: now,
        updatedAt: now,
      });

      return {
        id: docRef.id,
        ...taskData,
        completed: false,
        createdAt: now,
        updatedAt: now,
      };
    } catch (error: any) {
      throw new Error(getReadableErrorMessage(error));
    }
  },

  async updateTask(userId: string, taskId: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<void> {
    const now = new Date().toISOString();
    try {
      const taskDocRef = doc(db, 'users', userId, 'tasks', taskId);
      await updateDoc(taskDocRef, {
        ...updates,
        updatedAt: now,
      });
    } catch (error: any) {
      throw new Error(getReadableErrorMessage(error));
    }
  },

  async toggleTaskComplete(userId: string, taskId: string, currentCompleted: boolean): Promise<boolean> {
    const nextCompleted = !currentCompleted;
    await this.updateTask(userId, taskId, { completed: nextCompleted });
    return nextCompleted;
  },

  async deleteTask(userId: string, taskId: string): Promise<void> {
    try {
      const taskDocRef = doc(db, 'users', userId, 'tasks', taskId);
      await deleteDoc(taskDocRef);
    } catch (error: any) {
      throw new Error(getReadableErrorMessage(error));
    }
  },

  subscribeToTasks(userId: string, onUpdate: (tasks: Task[]) => void, onError?: (err: Error) => void) {
    const tasksRef = this.getTaskCollectionRef(userId);
    const q = query(tasksRef, orderBy('createdAt', 'desc'));
    return onSnapshot(
      q,
      (snapshot) => {
        const tasks: Task[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          tasks.push({
            id: docSnap.id,
            title: data.title || '',
            description: data.description || '',
            dueDate: data.dueDate || new Date().toISOString(),
            priority: (data.priority as TaskPriority) || 'medium',
            completed: Boolean(data.completed),
            createdAt: data.createdAt || new Date().toISOString(),
            updatedAt: data.updatedAt || new Date().toISOString(),
          });
        });
        onUpdate(tasks);
      },
      (error) => {
        if (onError) {
          onError(new Error(getReadableErrorMessage(error)));
        }
      }
    );
  },
};
