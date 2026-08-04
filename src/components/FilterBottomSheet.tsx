import React from 'react';
import { StyleSheet, View, Text, Modal, TouchableOpacity } from 'react-native';
import { Chip, SegmentedButtons } from 'react-native-paper';
import { TaskStatusFilter, TaskPriority, TaskSortOptions } from '../types/task.types';
import { AppButton } from './AppButton';
import { AppColors } from '../theme/colors';

interface FilterBottomSheetProps {
  visible: boolean;
  onDismiss: () => void;
  statusFilter: TaskStatusFilter;
  priorityFilter: TaskPriority | 'all';
  sortOptions: TaskSortOptions;
  onApply: (
    status: TaskStatusFilter,
    priority: TaskPriority | 'all',
    sort: TaskSortOptions
  ) => void;
  onReset: () => void;
}

export const FilterBottomSheet: React.FC<FilterBottomSheetProps> = ({
  visible,
  onDismiss,
  statusFilter,
  priorityFilter,
  sortOptions,
  onApply,
  onReset,
}) => {
  const [selectedStatus, setSelectedStatus] = React.useState<TaskStatusFilter>(statusFilter);
  const [selectedPriority, setSelectedPriority] = React.useState<TaskPriority | 'all'>(priorityFilter);
  const [selectedSortField, setSelectedSortField] = React.useState<'dueDate' | 'priority' | 'createdAt'>(sortOptions.field);

  React.useEffect(() => {
    setSelectedStatus(statusFilter);
    setSelectedPriority(priorityFilter);
    setSelectedSortField(sortOptions.field);
  }, [statusFilter, priorityFilter, sortOptions, visible]);

  const priorities: (TaskPriority | 'all')[] = ['all', 'low', 'medium', 'high'];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onDismiss}
    >
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onDismiss}>
        <View style={styles.sheet} onStartShouldSetResponder={() => true}>
          <View style={styles.handle} />
          <Text style={styles.title}>Filter & Sort Tasks</Text>

          {/* Status Filter */}
          <Text style={styles.sectionHeader}>Completion Status</Text>
          <SegmentedButtons
            value={selectedStatus}
            onValueChange={(val) => setSelectedStatus(val as TaskStatusFilter)}
            buttons={[
              { value: 'all', label: 'All' },
              { value: 'incomplete', label: 'Incomplete' },
              { value: 'completed', label: 'Completed' },
            ]}
            style={styles.segmented}
          />

          {/* Priority Filter */}
          <Text style={styles.sectionHeader}>Priority Level</Text>
          <View style={styles.chipRow}>
            {priorities.map((p) => (
              <Chip
                key={p}
                selected={selectedPriority === p}
                onPress={() => setSelectedPriority(p)}
                style={[
                  styles.chip,
                  selectedPriority === p && styles.selectedChip,
                ]}
                textStyle={{
                  color: selectedPriority === p ? AppColors.white : AppColors.primaryText,
                  fontWeight: selectedPriority === p ? '700' : '400',
                }}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </Chip>
            ))}
          </View>

          {/* Sort By */}
          <Text style={styles.sectionHeader}>Sort Order</Text>
          <SegmentedButtons
            value={selectedSortField}
            onValueChange={(val) => setSelectedSortField(val as 'dueDate' | 'priority' | 'createdAt')}
            buttons={[
              { value: 'dueDate', label: 'Due Date' },
              { value: 'priority', label: 'Priority' },
              { value: 'createdAt', label: 'Newest' },
            ]}
            style={styles.segmented}
          />

          {/* Actions */}
          <View style={styles.actionRow}>
            <AppButton
              title="Reset"
              mode="outlined"
              onPress={() => {
                onReset();
                onDismiss();
              }}
              style={styles.actionBtn}
            />
            <AppButton
              title="Apply Filters"
              mode="contained"
              onPress={() => {
                onApply(selectedStatus, selectedPriority, {
                  field: selectedSortField,
                  direction: 'asc',
                });
                onDismiss();
              }}
              style={styles.actionBtn}
            />
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: AppColors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 36,
  },
  handle: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: AppColors.divider,
    alignSelf: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: AppColors.primaryText,
    marginBottom: 16,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.secondaryText,
    marginTop: 16,
    marginBottom: 8,
  },
  segmented: {
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  chip: {
    backgroundColor: AppColors.hover,
  },
  selectedChip: {
    backgroundColor: AppColors.primaryButton,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  actionBtn: {
    flex: 1,
  },
});
