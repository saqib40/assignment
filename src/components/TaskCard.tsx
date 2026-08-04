import React, { memo } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Checkbox } from 'react-native-paper';
import { Task, TaskPriority } from '../types/task.types';
import { PriorityChip } from './PriorityChip';
import { formatRelativeDueDate } from '../utils/date.utils';
import { AppColors } from '../theme/colors';

interface TaskCardProps {
  task: Task;
  onPress: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
}

const PRIORITY_ACCENT: Record<TaskPriority, string> = {
  low: AppColors.priorityLow,
  medium: AppColors.priorityMedium,
  high: AppColors.priorityHigh,
};

export const TaskCard: React.FC<TaskCardProps> = memo(({ task, onPress, onToggleComplete }) => {
  const { label: dueLabel, isOverdue } = formatRelativeDueDate(task.dueDate);
  const accent = PRIORITY_ACCENT[task.priority];

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onPress(task)}
      style={[styles.card, task.completed && styles.completedCard]}
    >
      <View style={[styles.accentBar, { backgroundColor: accent }]} />

      <View style={styles.leftRow}>
        <View style={[styles.checkWrap, task.completed && styles.checkWrapDone]}>
          <Checkbox.Android
            status={task.completed ? 'checked' : 'unchecked'}
            color={task.completed ? AppColors.priorityLow : AppColors.primaryButton}
            uncheckedColor={AppColors.secondaryText}
            onPress={() => onToggleComplete(task)}
          />
        </View>

        <View style={styles.contentContainer}>
          <Text
            style={[styles.title, task.completed && styles.completedText]}
            numberOfLines={1}
          >
            {task.title}
          </Text>

          {task.description ? (
            <Text style={[styles.description, task.completed && styles.completedText]} numberOfLines={2}>
              {task.description}
            </Text>
          ) : null}

          <View style={styles.metaRow}>
            <PriorityChip priority={task.priority} />
            <Text style={[styles.dueDateText, isOverdue && styles.overdueText]}>
              {dueLabel}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: AppColors.surface,
    borderRadius: 18,
    paddingVertical: 14,
    paddingRight: 14,
    marginVertical: 7,
    borderWidth: 1,
    borderColor: AppColors.divider,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    overflow: 'hidden',
  },
  completedCard: {
    backgroundColor: AppColors.hover,
    borderColor: 'transparent',
    opacity: 0.75,
  },
  accentBar: {
    width: 4,
    borderTopLeftRadius: 18,
    borderBottomLeftRadius: 18,
  },
  leftRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 10,
  },
  checkWrap: {
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkWrapDone: {
    backgroundColor: AppColors.priorityLowBg,
    borderRadius: 8,
    height: 30,
  },
  contentContainer: {
    flex: 1,
    marginLeft: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.primaryText,
    marginBottom: 4,
    letterSpacing: 0.1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: AppColors.secondaryText,
  },
  description: {
    fontSize: 13,
    color: AppColors.secondaryText,
    marginBottom: 12,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  dueDateText: {
    fontSize: 12,
    fontWeight: '500',
    color: AppColors.secondaryText,
  },
  overdueText: {
    color: AppColors.error,
    fontWeight: '700',
  },
});