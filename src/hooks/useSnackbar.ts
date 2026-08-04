import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { showSnackbar, hideSnackbar } from '../store/slices/uiSlice';

export const useSnackbar = () => {
  const dispatch = useAppDispatch();
  const snackbar = useAppSelector((state) => state.ui.snackbar);

  const notify = useCallback(
    (message: string, type: 'info' | 'success' | 'error' = 'info') => {
      dispatch(showSnackbar({ message, type }));
    },
    [dispatch]
  );

  const dismiss = useCallback(() => {
    dispatch(hideSnackbar());
  }, [dispatch]);

  return {
    snackbar,
    notify,
    dismiss,
  };
};
