import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/navigation.types';
import { ScreenContainer } from '../../components/ScreenContainer';
import { AppTextField } from '../../components/AppTextField';
import { AppButton } from '../../components/AppButton';
import { AppHeader } from '../../components/AppHeader';
import { registerUser } from '../../store/slices/authSlice';
import { registerSchema, RegisterFormData } from '../../services/validation.service';
import { useAuth } from '../../hooks/useAuth';
import { useSnackbar } from '../../hooks/useSnackbar';
import { AppColors } from '../../theme/colors';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const { register, loading, error, clearError } = useAuth();
  const { notify } = useSnackbar();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    clearError();
    const result = await register(data);
    if (registerUser.rejected.match(result)) {
      notify((result.payload as string) || 'Registration failed', 'error');
    } else {
      notify('Account created successfully!', 'success');
    }
  };

  return (
    <ScreenContainer scrollable padding={24}>
      <AppHeader
        title=""
        showBack
        onBackPress={() => navigation.goBack()}
      />

      <View style={styles.headerContainer}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join thousands of gig workers optimizing their workflow.</Text>
      </View>

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorBoxText}>{error}</Text>
        </View>
      ) : null}

      <View style={styles.form}>
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppTextField
              label="Full Name"
              placeholder="e.g. Sarah Jenkins"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              errorText={errors.name?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppTextField
              label="Email Address"
              placeholder="e.g. sarah@gig.com"
              keyboardType="email-address"
              autoCapitalize="none"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              errorText={errors.email?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppTextField
              label="Password"
              placeholder="••••••••"
              secureTextEntry
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              errorText={errors.password?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppTextField
              label="Confirm Password"
              placeholder="••••••••"
              secureTextEntry
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              errorText={errors.confirmPassword?.message}
            />
          )}
        />

        <AppButton
          title="Create Account"
          mode="contained"
          loading={loading}
          onPress={handleSubmit(onSubmit)}
          style={styles.submitBtn}
        />

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    marginVertical: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: AppColors.primaryText,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: AppColors.secondaryText,
    lineHeight: 22,
  },
  errorBox: {
    backgroundColor: AppColors.errorContainer,
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  errorBoxText: {
    color: AppColors.error,
    fontSize: 14,
  },
  form: {
    marginTop: 8,
  },
  submitBtn: {
    marginTop: 20,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: AppColors.secondaryText,
    fontSize: 15,
  },
  loginLink: {
    color: AppColors.primaryButton,
    fontWeight: '700',
    fontSize: 15,
  },
});
