import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
import dayjs, { Dayjs } from 'dayjs';
import { AppColors } from '../theme/colors';
import { AppIcon } from './AppIcon';

interface MaterialDatePickerProps {
  label?: string;
  value: string; // ISO or YYYY-MM-DD
  onChange: (dateString: string) => void;
  errorText?: string;
}

export const MaterialDatePicker: React.FC<MaterialDatePickerProps> = ({
  label = 'Due Date',
  value,
  onChange,
  errorText,
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  // Current selected dayjs object
  const parsedValue = dayjs(value).isValid() ? dayjs(value) : dayjs();
  const [tempDate, setTempDate] = useState<Dayjs>(parsedValue);
  const [viewMonth, setViewMonth] = useState<Dayjs>(parsedValue.startOf('month'));

  const quickDates = [
    { label: 'Today', value: dayjs().format('YYYY-MM-DD') },
    { label: 'Tomorrow', value: dayjs().add(1, 'day').format('YYYY-MM-DD') },
    { label: 'In 3 Days', value: dayjs().add(3, 'day').format('YYYY-MM-DD') },
    { label: 'In 1 Week', value: dayjs().add(7, 'day').format('YYYY-MM-DD') },
  ];

  const handleOpen = () => {
    const current = dayjs(value).isValid() ? dayjs(value) : dayjs();
    setTempDate(current);
    setViewMonth(current.startOf('month'));
    setModalVisible(true);
  };

  const handleConfirm = () => {
    onChange(tempDate.format('YYYY-MM-DD'));
    setModalVisible(false);
  };

  const handleQuickSelect = (dateStr: string) => {
    onChange(dateStr);
    const d = dayjs(dateStr);
    setTempDate(d);
    setViewMonth(d.startOf('month'));
  };

  // Calendar Grid Generation
  const daysInMonth = viewMonth.daysInMonth();
  const startDayOfWeek = viewMonth.startOf('month').day(); // 0 = Sun, 1 = Mon ...

  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < startDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarDays.push(d);
  }

  const weekHeaders = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const isToday = (dayNum: number) => {
    const checkDate = viewMonth.date(dayNum);
    return checkDate.isSame(dayjs(), 'day');
  };

  const isSelected = (dayNum: number) => {
    const checkDate = viewMonth.date(dayNum);
    return checkDate.isSame(tempDate, 'day');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.fieldLabel}>{label}</Text>

      {/* Main Interactive Field */}
      <TouchableOpacity
        style={[styles.fieldBox, errorText ? styles.fieldBoxError : null]}
        onPress={handleOpen}
        activeOpacity={0.75}
      >
        <View style={styles.fieldLeft}>
          <AppIcon name="calendar-blank-outline" size={22} color={AppColors.primaryButton} />
          <View>
            <Text style={styles.formattedValueText}>
              {parsedValue.format('ddd, MMM D, YYYY')}
            </Text>
            <Text style={styles.isoSubText}>{parsedValue.format('YYYY-MM-DD')}</Text>
          </View>
        </View>
        <View style={styles.dropdownArrow}>
          <AppIcon name="chevron-down" size={18} color={AppColors.secondaryText} />
        </View>
      </TouchableOpacity>

      {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

      {/* Quick Select Chips */}
      <View style={styles.presetRow}>
        {quickDates.map((qd) => {
          const active = dayjs(value).format('YYYY-MM-DD') === qd.value;
          return (
            <TouchableOpacity
              key={qd.label}
              onPress={() => handleQuickSelect(qd.value)}
              style={[styles.presetChip, active && styles.presetChipActive]}
            >
              <Text style={[styles.presetChipText, active && styles.presetChipTextActive]}>
                {qd.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Material 3 Calendar Picker Modal */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.dialogCard}>
            {/* MD3 Date Picker Hero Header */}
            <View style={styles.heroHeader}>
              <Text style={styles.heroSub}>SELECT DUE DATE</Text>
              <Text style={styles.heroTitle}>{tempDate.format('ddd, MMM D')}</Text>
              <Text style={styles.heroYear}>{tempDate.format('YYYY')}</Text>
            </View>

            {/* Month Navigation */}
            <View style={styles.monthBar}>
              <TouchableOpacity
                onPress={() => setViewMonth(viewMonth.subtract(1, 'month'))}
                style={styles.monthNavBtn}
              >
                <Text style={styles.navArrow}>◀</Text>
              </TouchableOpacity>

              <Text style={styles.monthTitle}>{viewMonth.format('MMMM YYYY')}</Text>

              <TouchableOpacity
                onPress={() => setViewMonth(viewMonth.add(1, 'month'))}
                style={styles.monthNavBtn}
              >
                <Text style={styles.navArrow}>▶</Text>
              </TouchableOpacity>
            </View>

            {/* Days of Week Header */}
            <View style={styles.weekHeaderRow}>
              {weekHeaders.map((h, i) => (
                <Text key={i} style={styles.weekHeaderCell}>
                  {h}
                </Text>
              ))}
            </View>

            {/* Calendar Grid */}
            <View style={styles.grid}>
              {calendarDays.map((dayNum, idx) => {
                if (dayNum === null) {
                  return <View key={`empty-${idx}`} style={styles.dayCell} />;
                }

                const selected = isSelected(dayNum);
                const today = isToday(dayNum);

                return (
                  <TouchableOpacity
                    key={`day-${dayNum}`}
                    onPress={() => setTempDate(viewMonth.date(dayNum))}
                    style={[
                      styles.dayCell,
                      today && styles.todayCell,
                      selected && styles.selectedDayCell,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        today && styles.todayText,
                        selected && styles.selectedDayText,
                      ]}
                    >
                      {dayNum}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Dialog Action Buttons */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.dialogBtn}
              >
                <Text style={styles.cancelBtnText}>CANCEL</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleConfirm}
                style={[styles.dialogBtn, styles.confirmBtn]}
              >
                <Text style={styles.confirmBtnText}>SELECT DATE</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: AppColors.secondaryText,
    marginBottom: 6,
  },
  fieldBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: AppColors.surface,
    borderWidth: 1.5,
    borderColor: AppColors.primaryButton,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  fieldBoxError: {
    borderColor: AppColors.error,
  },
  fieldLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  formattedValueText: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.primaryText,
  },
  isoSubText: {
    fontSize: 12,
    color: AppColors.secondaryText,
    marginTop: 1,
  },
  dropdownArrow: {
    marginLeft: 'auto',
  },
  errorText: {
    fontSize: 12,
    color: AppColors.error,
    marginTop: 4,
    marginLeft: 4,
  },
  presetRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  presetChip: {
    backgroundColor: AppColors.hover,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  presetChipActive: {
    backgroundColor: AppColors.primaryButton,
  },
  presetChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: AppColors.primaryText,
  },
  presetChipTextActive: {
    color: AppColors.white,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(10, 31, 26, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dialogCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: AppColors.surface,
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  heroHeader: {
    backgroundColor: AppColors.primaryButton,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  heroSub: {
    fontSize: 11,
    fontWeight: '800',
    color: AppColors.selected,
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: AppColors.white,
  },
  heroYear: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.selected,
    marginTop: 2,
  },
  monthBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  monthTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.primaryText,
  },
  monthNavBtn: {
    padding: 8,
  },
  navArrow: {
    fontSize: 14,
    color: AppColors.primaryButton,
  },
  weekHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  weekHeaderCell: {
    width: 36,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    color: AppColors.secondaryText,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  dayCell: {
    width: '14.28%',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 2,
  },
  todayCell: {
    borderWidth: 1.5,
    borderColor: AppColors.primaryButton,
    borderRadius: 20,
  },
  selectedDayCell: {
    backgroundColor: AppColors.primaryButton,
    borderRadius: 20,
    borderWidth: 0,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.primaryText,
  },
  todayText: {
    color: AppColors.primaryButton,
    fontWeight: '700',
  },
  selectedDayText: {
    color: AppColors.white,
    fontWeight: '800',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: AppColors.divider,
  },
  dialogBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  confirmBtn: {
    backgroundColor: AppColors.primaryButton,
  },
  cancelBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: AppColors.secondaryText,
  },
  confirmBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: AppColors.white,
  },
});
