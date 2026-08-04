import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { Chip } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation.types';
import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { AppTextField } from '../../components/AppTextField';
import { AppButton } from '../../components/AppButton';
import { taskSchema, TaskFormData } from '../../services/validation.service';
import { useTasks } from '../../hooks/useTasks';
import { useSnackbar } from '../../hooks/useSnackbar';
import { TaskPriority } from '../../types/task.types';
import { AppColors } from '../../theme/colors';
import dayjs from 'dayjs';
import { MaterialDatePicker } from '../../components/MaterialDatePicker';

type Props = NativeStackScreenProps<RootStackParamList, 'EditTask'>;

export const EditTaskScreen: React.FC<Props> = ({ route, navigation }) => {
  const { task } = route.params;
  const { editTask } = useTasks();
  const { notify } = useSnackbar();

  const formattedDefaultDueDate = dayjs(task.dueDate).isValid()
    ? dayjs(task.dueDate).format('YYYY-MM-DD')
    : dayjs().format('YYYY-MM-DD');

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task.title,
      description: task.description,
      dueDate: formattedDefaultDueDate,
      priority: task.priority,
    },
  });

  const selectedPriority = watch('priority');

  const priorities: TaskPriority[] = ['low', 'medium', 'high'];

  const onSubmit = async (data: TaskFormData) => {
    try {
      await editTask(task.id, {
        title: data.title.trim(),
        description: data.description.trim(),
        dueDate: dayjs(data.dueDate).toISOString(),
        priority: data.priority,
      });
      notify('Task updated successfully! ✨', 'success');
      navigation.goBack();
    } catch (err: any) {
      notify(err.message || 'Failed to update task', 'error');
    }
  };

  return (
    <ScreenContainer padding={16}>
      <AppHeader
        title="Edit Task"
        subtitle={`Editing task: ${task.title}`}
        showBack
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.formContent} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Controller
          control={control}
          name="title"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppTextField
              label="Task Title *"
              placeholder="Task title..."
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              errorText={errors.title?.message}
            />
          )}
        />

        {/* Description */}
        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppTextField
              label="Description / Notes"
              placeholder="Enter pickup details, gate codes, or instructions..."
              multiline
              numberOfLines={3}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              errorText={errors.description?.message}
            />
          )}
        />

        {/* Priority Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Priority Level</Text>
          <View style={styles.chipGroup}>
            {priorities.map((p) => {
              const isSelected = selectedPriority === p;
              return (
                <Chip
                  key={p}
                  selected={isSelected}
                  onPress={() => setValue('priority', p)}
                  style={[styles.chip, isSelected && styles.selectedChip]}
                  textStyle={{
                    color: isSelected ? AppColors.white : AppColors.primaryText,
                    fontWeight: isSelected ? '700' : '500',
                  }}
                >
                  {p.toUpperCase()}
                </Chip>
              );
            })}
          </View>
        </View>

        {/* Material 3 Due Date Picker */}
        <Controller
          control={control}
          name="dueDate"
          render={({ field: { onChange, value } }) => (
            <MaterialDatePicker
              label="Due Date *"
              value={value}
              onChange={onChange}
              errorText={errors.dueDate?.message}
            />
          )}
        />

        {/* Submit */}
        <AppButton
          title="Update Task"
          mode="contained"
          loading={isSubmitting}
          onPress={handleSubmit(onSubmit)}
          style={styles.saveBtn}
        />
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  formContent: {
    paddingVertical: 12,
    paddingBottom: 40,
  },
  section: {
    marginVertical: 12,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: AppColors.secondaryText,
    marginBottom: 8,
  },
  chipGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: AppColors.hover,
  },
  selectedChip: {
    backgroundColor: AppColors.primaryButton,
  },
  dateBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: AppColors.surface,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: AppColors.divider,
  },
  selectedDateBox: {
    backgroundColor: AppColors.primaryButton,
    borderColor: AppColors.primaryButton,
  },
  dateBoxText: {
    fontSize: 14,
    fontWeight: '700',
    color: AppColors.primaryText,
  },
  dateBoxSub: {
    fontSize: 12,
    color: AppColors.secondaryText,
    marginTop: 2,
  },
  selectedDateText: {
    color: AppColors.white,
  },
  saveBtn: {
    marginTop: 24,
  },
});
