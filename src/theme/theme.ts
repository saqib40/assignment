import { MD3LightTheme } from 'react-native-paper';
import { AppColors } from './colors';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: AppColors.primaryButton,
    onPrimary: AppColors.white,
    primaryContainer: AppColors.selected,
    onPrimaryContainer: AppColors.primaryText,
    secondary: AppColors.secondaryText,
    onSecondary: AppColors.white,
    secondaryContainer: AppColors.hover,
    onSecondaryContainer: AppColors.primaryText,
    background: AppColors.background,
    onBackground: AppColors.primaryText,
    surface: AppColors.surface,
    onSurface: AppColors.primaryText,
    surfaceVariant: AppColors.hover,
    onSurfaceVariant: AppColors.secondaryText,
    outline: AppColors.divider,
    error: AppColors.error,
    errorContainer: AppColors.errorContainer,
    onError: AppColors.onError,
  },
  roundness: 12,
};

export type AppTheme = typeof theme;
