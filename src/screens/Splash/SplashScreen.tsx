import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { AuthService } from '../../services/auth.service';
import { useAppDispatch } from '../../store';
import { setCurrentUser } from '../../store/slices/authSlice';
import { AppIcon } from '../../components/AppIcon';
import { AppColors } from '../../theme/colors';

export const SplashScreen: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const unsubscribe = AuthService.subscribeToAuthChanges((user) => {
      dispatch(setCurrentUser(user));
    });

    return () => unsubscribe();
  }, [dispatch]);

  return (
    <View style={styles.container}>
      <View style={styles.logoCircle}>
        <AppIcon name="lightning-bolt" size={44} color={AppColors.primaryButton} />
      </View>
      <Text style={styles.appName}>GigTasker</Text>
      <Text style={styles.tagline}>Task Management for Gig Workers</Text>
      <ActivityIndicator size={32} color={AppColors.primaryButton} style={styles.spinner} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: AppColors.selected,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  appName: {
    fontSize: 32,
    fontWeight: '800',
    color: AppColors.primaryText,
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: 15,
    color: AppColors.secondaryText,
    marginTop: 6,
    marginBottom: 32,
  },
  spinner: {
    marginTop: 16,
  },
});
