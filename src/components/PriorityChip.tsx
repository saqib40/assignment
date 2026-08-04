import React from 'react';
import { StyleSheet, View, Text, ViewStyle } from 'react-native';
import { TaskPriority } from '../types/task.types';
import { getPriorityInfo } from '../utils/priority.utils';

interface PriorityChipProps {
  priority: TaskPriority;
  style?: ViewStyle;
}

export const PriorityChip: React.FC<PriorityChipProps> = ({ priority, style }) => {
  const info = getPriorityInfo(priority);

  return (
    <View style={[styles.chip, { backgroundColor: info.backgroundColor }, style]}>
      <Text style={[styles.label, { color: info.color }]}>{info.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
});
