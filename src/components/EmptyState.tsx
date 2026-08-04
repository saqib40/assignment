import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { AppButton } from './AppButton';
import { AppColors } from '../theme/colors';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionTitle?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Tasks Found',
  description = 'You have no gig tasks scheduled. Tap below to create your first task!',
  actionTitle,
  onAction,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.illustration}>
        <View style={[styles.cardBase, styles.cardBack]} />
        <View style={[styles.cardBase, styles.cardFront]}>
          <View style={styles.cardHeader} />
          <View style={styles.cardLine} />
          <View style={[styles.cardLine, styles.cardLineShort]} />
          <View style={styles.tagRow}>
            <View style={styles.priorityTag} />
            <Text style={styles.plusBadge}>＋</Text>
          </View>
        </View>
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>

      {actionTitle && onAction && (
        <AppButton title={actionTitle} mode="contained" onPress={onAction} style={styles.button} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  illustration: {
    width: 96,
    height: 84,
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBase: {
    position: 'absolute',
    width: 72,
    height: 56,
    borderRadius: 12,
    padding: 8,
  },
  cardBack: {
    backgroundColor: AppColors.selected,
    transform: [{ rotate: '-12deg' }, { translateX: -10 }],
  },
  cardFront: {
    backgroundColor: AppColors.surface,
    borderWidth: 1,
    borderColor: AppColors.divider,
    shadowColor: AppColors.primaryText,
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  cardHeader: {
    width: 28,
    height: 6,
    borderRadius: 3,
    backgroundColor: AppColors.primaryButton,
    marginBottom: 6,
  },
  cardLine: {
    width: '100%',
    height: 4,
    borderRadius: 2,
    backgroundColor: AppColors.hover,
    marginVertical: 3,
  },
  cardLineShort: {
    width: '70%',
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 3,
  },
  priorityTag: {
    width: 20,
    height: 7,
    borderRadius: 4,
    backgroundColor: AppColors.hover,
  },
  plusBadge: {
    fontSize: 14,
    fontWeight: '700',
    color: AppColors.primaryButton,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: AppColors.primaryText,
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: AppColors.secondaryText,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
    maxWidth: 280,
  },
  button: {
    marginTop: 4,
    alignSelf: 'stretch',
  },
});