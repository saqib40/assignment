import React from 'react';
import { Portal, Dialog, Paragraph } from 'react-native-paper';
import { AppButton } from './AppButton';
import { AppColors } from '../theme/colors';

interface ConfirmationDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmTitle?: string;
  cancelTitle?: string;
  loading?: boolean;
  onConfirm: () => void;
  onDismiss: () => void;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  visible,
  title,
  message,
  confirmTitle = 'Delete',
  cancelTitle = 'Cancel',
  loading = false,
  onConfirm,
  onDismiss,
}) => {
  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onDismiss} style={{ backgroundColor: AppColors.surface, borderRadius: 20 }}>
        <Dialog.Title style={{ fontWeight: '700', color: AppColors.primaryText }}>{title}</Dialog.Title>
        <Dialog.Content>
          <Paragraph style={{ color: AppColors.secondaryText, fontSize: 15, lineHeight: 22 }}>
            {message}
          </Paragraph>
        </Dialog.Content>
        <Dialog.Actions style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
          <AppButton title={cancelTitle} mode="text" onPress={onDismiss} disabled={loading} />
          <AppButton
            title={confirmTitle}
            mode="contained"
            onPress={onConfirm}
            loading={loading}
            style={{ backgroundColor: AppColors.error }}
          />
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};
