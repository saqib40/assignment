import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation.types';
import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { AppButton } from '../../components/AppButton';
import { PriorityChip } from '../../components/PriorityChip';
import { ConfirmationDialog } from '../../components/ConfirmationDialog';
import { useTasks } from '../../hooks/useTasks';
import { useSnackbar } from '../../hooks/useSnackbar';
import { formatDate, formatRelativeDueDate } from '../../utils/date.utils';
import { AppColors } from '../../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetails'>;

export const TaskDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { taskId } = route.params;
  const { tasks, toggleComplete, deleteTask } = useTasks();
  const { notify } = useSnackbar();

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return (
      <ScreenContainer padding={16}>
        <AppHeader title="Task Details" showBack onBackPress={() => navigation.goBack()} />
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundText}>Task not found or has been deleted.</Text>
          <AppButton title="Back to Tasks" mode="contained" onPress={() => navigation.goBack()} />
        </View>
      </ScreenContainer>
    );
  }

  const { label: dueLabel, isOverdue } = formatRelativeDueDate(task.dueDate);

  const handleToggleComplete = async () => {
    try {
      await toggleComplete(task.id, task.completed);
      notify(task.completed ? 'Marked as incomplete' : 'Completed! 🎉', 'success');
    } catch (err: any) {
      notify(err.message || 'Failed to update task state', 'error');
    }
  };

  const handleDeleteConfirm = async () => {
    setDeleting(true);
    try {
      await deleteTask(task.id);
      notify('Task deleted successfully', 'info');
      setDeleteModalVisible(false);
      navigation.goBack();
    } catch (err: any) {
      notify(err.message || 'Failed to delete task', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <ScreenContainer padding={16}>
      <AppHeader
        title="Task Details"
        showBack
        onBackPress={() => navigation.goBack()}
        rightAction={
          <AppButton
            title="Edit"
            mode="text"
            onPress={() => navigation.navigate('EditTask', { task })}
          />
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Status Badge & Priority */}
        <View style={styles.topRow}>
          <PriorityChip priority={task.priority} />
          <View style={[styles.statusTag, task.completed ? styles.completedTag : styles.pendingTag]}>
            <Text style={[styles.statusTagText, task.completed ? styles.completedTagText : styles.pendingTagText]}>
              {task.completed ? 'Completed' : 'Incomplete'}
            </Text>
          </View>
        </View>

        {/* Title */}
        <Text style={[styles.title, task.completed && styles.completedTitle]}>{task.title}</Text>

        {/* Dates Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Due Date:</Text>
            <Text style={[styles.infoValue, isOverdue && styles.overdueValue]}>
              {formatDate(task.dueDate, 'dddd, MMM D, YYYY')} ({dueLabel})
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Created:</Text>
            <Text style={styles.infoValue}>{formatDate(task.createdAt, 'MMM D, YYYY · h:mm A')}</Text>
          </View>
        </View>

        {/* Description Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.descriptionText}>
            {task.description || 'No additional details provided for this task.'}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionContainer}>
          <AppButton
            title={task.completed ? 'Mark as Incomplete' : 'Mark as Completed'}
            mode="contained"
            onPress={handleToggleComplete}
            style={[styles.actionBtn, task.completed && { backgroundColor: AppColors.secondaryText }]}
          />
          <AppButton
            title="Delete Task"
            mode="outlined"
            onPress={() => setDeleteModalVisible(true)}
            style={styles.deleteBtn}
            labelStyle={{ color: AppColors.error }}
          />
        </View>
      </ScrollView>

      {/* Confirmation Modal */}
      <ConfirmationDialog
        visible={deleteModalVisible}
        title="Delete Gig Task?"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        confirmTitle="Delete"
        loading={deleting}
        onConfirm={handleDeleteConfirm}
        onDismiss={() => setDeleteModalVisible(false)}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingVertical: 12,
    paddingBottom: 40,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statusTag: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  completedTag: {
    backgroundColor: AppColors.selected,
  },
  pendingTag: {
    backgroundColor: AppColors.hover,
  },
  statusTagText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  completedTagText: {
    color: AppColors.primaryButton,
  },
  pendingTagText: {
    color: AppColors.secondaryText,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: AppColors.primaryText,
    marginBottom: 20,
    lineHeight: 30,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: AppColors.secondaryText,
  },
  infoCard: {
    backgroundColor: AppColors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: AppColors.divider,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.secondaryText,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.primaryText,
  },
  overdueValue: {
    color: AppColors.error,
  },
  divider: {
    height: 1,
    backgroundColor: AppColors.divider,
    marginVertical: 10,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.primaryText,
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 15,
    color: AppColors.secondaryText,
    lineHeight: 22,
    backgroundColor: AppColors.surface,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: AppColors.divider,
  },
  actionContainer: {
    gap: 12,
  },
  actionBtn: {
    marginTop: 8,
  },
  deleteBtn: {
    borderColor: AppColors.error,
  },
  notFoundContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  notFoundText: {
    fontSize: 16,
    color: AppColors.secondaryText,
    marginBottom: 16,
  },
});
