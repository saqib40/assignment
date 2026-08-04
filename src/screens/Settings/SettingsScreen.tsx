import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { List, Divider } from 'react-native-paper';
import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { AppButton } from '../../components/AppButton';
import { useAuth } from '../../hooks/useAuth';
import { useSnackbar } from '../../hooks/useSnackbar';
import { useEmulator } from '../../config/firebase.config';
import { AppColors } from '../../theme/colors';

export const SettingsScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const { notify } = useSnackbar();

  const handleLogout = async () => {
    try {
      await logout();
      notify('Signed out successfully', 'info');
    } catch (err: any) {
      notify(err.message || 'Failed to sign out', 'error');
    }
  };

  return (
    <ScreenContainer padding={16}>
      <AppHeader title="Settings & Profile" subtitle="Account preferences and app configuration" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>
              {user?.displayName ? user.displayName.charAt(0).toUpperCase() : 'G'}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user?.displayName || 'Gig Worker'}</Text>
            <Text style={styles.userEmail}>{user?.email || 'driver@gigtasker.com'}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleBadgeText}>Verified Worker Account</Text>
            </View>
          </View>
        </View>

        {/* Section: Application Status */}
        <List.Section>
          <List.Subheader style={styles.sectionHeader}>System Status</List.Subheader>
          
          <List.Item
            title="Backend Integration"
            description={useEmulator ? 'Connected to Firebase Emulators (Docker)' : 'Connected to Cloud Firestore (Production)'}
            left={(props) => <List.Icon {...props} icon="cloud-check" color={AppColors.primaryButton} />}
            style={styles.listItem}
          />
          <Divider />

          <List.Item
            title="Material Design Theme"
            description="Mint & Teal M3 Theme Palette"
            left={(props) => <List.Icon {...props} icon="palette" color={AppColors.primaryButton} />}
            style={styles.listItem}
          />
          <Divider />

          <List.Item
            title="Version"
            description="v1.0.0 (Expo SDK 57)"
            left={(props) => <List.Icon {...props} icon="information-outline" color={AppColors.primaryButton} />}
            style={styles.listItem}
          />
        </List.Section>

        {/* Section: Actions */}
        <View style={styles.actionSection}>
          <AppButton
            title="Sign Out"
            mode="contained"
            onPress={handleLogout}
            style={styles.logoutBtn}
          />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingVertical: 12,
    paddingBottom: 40,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.surface,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: AppColors.divider,
    marginBottom: 20,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: AppColors.primaryButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 26,
    fontWeight: '700',
    color: AppColors.white,
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.primaryText,
  },
  userEmail: {
    fontSize: 13,
    color: AppColors.secondaryText,
    marginTop: 2,
  },
  roleBadge: {
    alignSelf: 'flex-start',
    backgroundColor: AppColors.hover,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 6,
  },
  roleBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: AppColors.primaryButton,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: AppColors.secondaryText,
    paddingHorizontal: 0,
  },
  listItem: {
    backgroundColor: AppColors.surface,
    paddingVertical: 8,
  },
  actionSection: {
    marginTop: 24,
  },
  logoutBtn: {
    backgroundColor: AppColors.error,
  },
});
