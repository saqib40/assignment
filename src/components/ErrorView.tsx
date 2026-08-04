import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { AppButton } from './AppButton';
import { AppColors } from '../theme/colors';

interface ErrorViewProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorView: React.FC<ErrorViewProps> = ({
  message = 'Something went wrong while fetching data.',
  onRetry,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Oops!</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <AppButton title="Try Again" mode="contained" onPress={onRetry} style={styles.button} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: AppColors.background,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: AppColors.error,
    marginBottom: 8,
  },
  message: {
    fontSize: 15,
    color: AppColors.secondaryText,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  button: {
    minWidth: 140,
  },
});
