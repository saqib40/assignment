import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { setTasks } from '../store/slices/taskSlice';
import { TaskService } from '../services/task.service';

export const useFirestore = () => {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.auth.currentUser);

  useEffect(() => {
    if (!currentUser?.uid) return;

    const unsubscribe = TaskService.subscribeToTasks(
      currentUser.uid,
      (tasks) => {
        dispatch(setTasks(tasks));
      },
      (error) => {
        console.warn('Firestore subscription error:', error.message);
      }
    );

    return () => {
      unsubscribe();
    };
  }, [currentUser?.uid, dispatch]);
};
