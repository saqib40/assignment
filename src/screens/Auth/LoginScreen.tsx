import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/navigation.types';
import { ScreenContainer } from '../../components/ScreenContainer';
import { AppTextField } from '../../components/AppTextField';
import { AppButton } from '../../components/AppButton';
import { loginUser } from '../../store/slices/authSlice';
import { loginSchema, LoginFormData } from '../../services/validation.service';
import { useAuth } from '../../hooks/useAuth';
import { useSnackbar } from '../../hooks/useSnackbar';
import { AppColors } from '../../theme/colors';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { login, loading, error, clearError } = useAuth();
  const { notify } = useSnackbar();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    clearError();
    const result = await login(data);
    if (loginUser.rejected.match(result)) {
      notify((result.payload as string) || 'Login failed', 'error');
    } else {
      notify('Welcome back!', 'success');
    }
  };

  return (
    <ScreenContainer scrollable padding={24}>
      <View style={styles.headerContainer}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Gig Worker Hub</Text>
        </View>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to manage your daily gig tasks and routes.</Text>
      </View>

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorBoxText}>{error}</Text>
        </View>
      ) : null}

      <View style={styles.form}>
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppTextField
              label="Email Address"
              placeholder="e.g. alex@driver.com"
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

        <AppButton
          title="Sign In"
          mode="contained"
          loading={loading}
          onPress={handleSubmit(onSubmit)}
          style={styles.submitBtn}
        />

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.registerLink}>Register</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    marginTop: 40,
    marginBottom: 24,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: AppColors.hover,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 12,
  },
  badgeText: {
    color: AppColors.primaryButton,
    fontWeight: '700',
    fontSize: 12,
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
    marginTop: 16,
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
  registerLink: {
    color: AppColors.primaryButton,
    fontWeight: '700',
    fontSize: 15,
  },
});
