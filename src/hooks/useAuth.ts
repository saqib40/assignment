import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { loginUser, registerUser, logoutUser, clearAuthError } from '../store/slices/authSlice';
import { LoginCredentials, RegisterData } from '../types/auth.types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { currentUser, authStatus, loading, error } = useAppSelector((state) => state.auth);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const result = await dispatch(loginUser(credentials));
      return result;
    },
    [dispatch]
  );

  const register = useCallback(
    async (data: RegisterData) => {
      const result = await dispatch(registerUser(data));
      return result;
    },
    [dispatch]
  );

  const logout = useCallback(async () => {
    await dispatch(logoutUser());
  }, [dispatch]);

  const clearError = useCallback(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  return {
    user: currentUser,
    isAuthenticated: Boolean(currentUser),
    authStatus,
    loading,
    error,
    login,
    register,
    logout,
    clearError,
  };
};
