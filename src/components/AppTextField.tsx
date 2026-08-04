import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { TextInput, HelperText, TextInputProps } from 'react-native-paper';
import { AppColors } from '../theme/colors';

interface AppTextFieldProps extends Omit<TextInputProps, 'theme'> {
  label: string;
  errorText?: string;
  containerStyle?: ViewStyle;
}

export const AppTextField: React.FC<AppTextFieldProps> = ({
  label,
  errorText,
  containerStyle,
  mode = 'outlined',
  style,
  ...rest
}) => {
  const hasError = Boolean(errorText);

  return (
    <View style={[styles.container, containerStyle]}>
      <TextInput
        label={label}
        mode={mode}
        error={hasError}
        outlineColor={AppColors.divider}
        activeOutlineColor={AppColors.primaryButton}
        textColor={AppColors.primaryText}
        placeholderTextColor={AppColors.secondaryText}
        style={[styles.input, style]}
        {...rest}
      />
      {hasError && (
        <HelperText type="error" visible={hasError} style={styles.errorText}>
          {errorText}
        </HelperText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
    width: '100%',
  },
  input: {
    backgroundColor: AppColors.surface,
    fontSize: 16,
  },
  errorText: {
    fontSize: 12,
    color: AppColors.error,
  },
});
