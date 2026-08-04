import React from 'react';
import { StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Button, ButtonProps } from 'react-native-paper';
import { AppColors } from '../theme/colors';

interface AppButtonProps extends Omit<ButtonProps, 'children'> {
  title: string;
  mode?: 'text' | 'outlined' | 'contained' | 'elevated' | 'contained-tonal';
  style?: StyleProp<ViewStyle>;
}

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  mode = 'contained',
  loading = false,
  disabled = false,
  style,
  ...rest
}) => {
  return (
    <Button
      mode={mode}
      loading={loading}
      disabled={disabled || loading}
      style={[
        styles.button,
        mode === 'contained' && styles.contained,
        mode === 'outlined' && styles.outlined,
        style,
      ]}
      labelStyle={styles.label}
      contentStyle={styles.content}
      {...rest}
    >
      {title}
    </Button>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 14,
    marginVertical: 6,
  },
  contained: {
    backgroundColor: AppColors.primaryButton,
  },
  outlined: {
    borderColor: AppColors.primaryButton,
  },
  content: {
    paddingVertical: 6,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
