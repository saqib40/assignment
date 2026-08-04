import React, { useEffect, useState, useCallback } from 'react';
import { StyleSheet, View, Text, FlatList, RefreshControl, TouchableOpacity } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation.types';
import { ScreenContainer } from '../../components/ScreenContainer';
import { TaskCard } from '../../components/TaskCard';
import { EmptyState } from '../../components/EmptyState';
import { FilterBottomSheet } from '../../components/FilterBottomSheet';
import { useAuth } from '../../hooks/useAuth';
import { useTasks } from '../../hooks/useTasks';
import { useFirestore } from '../../hooks/useFirestore';
import { useFilteredTasks } from '../../hooks/useFilteredTasks';
import { useSnackbar } from '../../hooks/useSnackbar';
import { AppIcon } from '../../components/AppIcon';
import { Task } from '../../types/task.types';
import { AppColors } from '../../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuth();
  const {
    tasks,
    filters,
    sort,
    loading,
    loadTasks,
    toggleComplete,
    updateSearch,
    updateStatusFilter,
    updatePriorityFilter,
    updateSort,
    clearAllFilters,
  } = useTasks();

  const { notify } = useSnackbar();
  const [refreshing, setRefreshing] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  // Subscribe to real-time Firestore updates
  useFirestore();

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadTasks();
    setRefreshing(false);
  }, [loadTasks]);

  const filteredTasks = useFilteredTasks(tasks, filters, sort);

  const totalCount = tasks.length;
  const pendingCount = tasks.filter((t) => !t.completed).length;
  const highCount = tasks.filter((t) => !t.completed && t.priority === 'high').length;

  const handleTaskPress = (task: Task) => {
    navigation.navigate('TaskDetails', { taskId: task.id });
  };

  const handleToggleComplete = async (task: Task) => {
    try {
      await toggleComplete(task.id, task.completed);
      notify(
        task.completed ? 'Task marked as incomplete' : 'Task completed! Great job! 🎉',
        'success'
      );
    } catch (err: any) {
      notify(err.message || 'Failed to update task state', 'error');
    }
  };

  const hasActiveFilters = filters.status !== 'all' || filters.priority !== 'all' || filters.searchQuery !== '';

  return (
    <ScreenContainer padding={16}>
      {/* Header Summary */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greetingText}>Hello, {user?.displayName || 'Gig Worker'} 👋</Text>
          <Text style={styles.headerSub}>Manage your daily shifts & gigs</Text>
        </View>
      </View>

      {/* Summary Cards */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: AppColors.hover }]}>
          <Text style={styles.statNumber}>{totalCount}</Text>
          <Text style={styles.statLabel}>Total Tasks</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: AppColors.selected }]}>
          <Text style={styles.statNumber}>{pendingCount}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: AppColors.priorityHighBg }]}>
          <Text style={[styles.statNumber, { color: AppColors.priorityHigh }]}>{highCount}</Text>
          <Text style={[styles.statLabel, { color: AppColors.priorityHigh }]}>High Priority</Text>
        </View>
      </View>

      {/* Search & Filter Bar */}
      <View style={styles.searchRow}>
        <View style={styles.searchGroup}>
          <Searchbar
            placeholder="Search gig tasks..."
            onChangeText={updateSearch}
            value={filters.searchQuery}
            style={styles.searchBar}
            inputStyle={styles.searchInput}
            iconColor={AppColors.primaryButton}
          />
          <TouchableOpacity
            onPress={() => setFilterModalVisible(true)}
            style={[styles.filterBtn, hasActiveFilters && styles.activeFilterBtn]}
            activeOpacity={0.7}
          >
            <AppIcon
              name={hasActiveFilters ? 'filter-variant' : 'tune-variant'}
              size={20}
              color={hasActiveFilters ? AppColors.primaryButton : AppColors.secondaryText}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Active Filter Chips Bar */}
      {hasActiveFilters && (
        <View style={styles.activeFiltersBar}>
          <Text style={styles.activeFiltersText}>Active Filters:</Text>
          {filters.status !== 'all' && (
            <View style={styles.activeTag}>
              <Text style={styles.activeTagText}>{filters.status}</Text>
            </View>
          )}
          {filters.priority !== 'all' && (
            <View style={styles.activeTag}>
              <Text style={styles.activeTagText}>{filters.priority}</Text>
            </View>
          )}
          <TouchableOpacity onPress={clearAllFilters} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>Clear All</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Task List */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={handleTaskPress}
            onToggleComplete={handleToggleComplete}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing || loading}
            onRefresh={onRefresh}
            colors={[AppColors.primaryButton]}
            tintColor={AppColors.primaryButton}
          />
        }
        ListEmptyComponent={
          <EmptyState
            title={hasActiveFilters ? 'No Matching Tasks' : 'No Tasks Scheduled'}
            description={
              hasActiveFilters
                ? 'Try adjusting or clearing your search and filter criteria.'
                : 'Use the "New Task" tab below in the navigation bar to create a task.'
            }
            actionTitle={hasActiveFilters ? 'Clear Filters' : undefined}
            onAction={hasActiveFilters ? clearAllFilters : undefined}
          />
        }
      />

      {/* Filter Bottom Sheet */}
      <FilterBottomSheet
        visible={filterModalVisible}
        onDismiss={() => setFilterModalVisible(false)}
        statusFilter={filters.status}
        priorityFilter={filters.priority}
        sortOptions={sort}
        onApply={(status, priority, sortOptions) => {
          updateStatusFilter(status);
          updatePriorityFilter(priority);
          updateSort(sortOptions);
        }}
        onReset={clearAllFilters}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 14,
  },
  greetingText: {
    fontSize: 20,
    fontWeight: '800',
    color: AppColors.primaryText,
  },
  headerSub: {
    fontSize: 13,
    color: AppColors.secondaryText,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: AppColors.primaryButton,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: AppColors.secondaryText,
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  searchRow: {
    marginBottom: 12,
  },
  searchGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AppColors.divider,
    borderRadius: 14,
    backgroundColor: AppColors.surface,
    overflow: 'hidden',
    height: 48,
  },
  searchBar: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 0,
    elevation: 0,
    height: 48,
  },
  searchInput: {
    fontSize: 15,
    minHeight: 0,
  },
  filterBtn: {
    width: 48,
    height: 48,
    backgroundColor: 'transparent',
    borderLeftWidth: 1,
    borderLeftColor: AppColors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeFilterBtn: {
    backgroundColor: AppColors.selected,
    borderColor: AppColors.primaryButton,
  },
  activeFiltersBar: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
    backgroundColor: AppColors.hover,
    padding: 8,
    borderRadius: 12,
  },
  activeFiltersText: {
    fontSize: 12,
    fontWeight: '600',
    color: AppColors.secondaryText,
  },
  activeTag: {
    backgroundColor: AppColors.primaryButton,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  activeTagText: {
    color: AppColors.white,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  clearBtn: {
    marginLeft: 'auto',
  },
  clearBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: AppColors.error,
  },
  listContent: {
    paddingBottom: 48,
  },
});
