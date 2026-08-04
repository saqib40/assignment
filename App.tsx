import React from 'react';
import { StatusBar } from 'react-native';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { PaperProvider, Snackbar } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store, persistor, useAppSelector, useAppDispatch } from './src/store';
import { hideSnackbar } from './src/store/slices/uiSlice';
import { theme } from './src/theme/theme';
import { RootNavigator } from './src/navigation/RootNavigator';
import { AppColors } from './src/theme/colors';

const GlobalSnackbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const snackbar = useAppSelector((state) => state.ui.snackbar);

  let bg = AppColors.primaryText;
  if (snackbar.type === 'success') bg = AppColors.primaryButton;
  if (snackbar.type === 'error') bg = AppColors.error;

  return (
    <Snackbar
      visible={snackbar.visible}
      onDismiss={() => dispatch(hideSnackbar())}
      duration={3000}
      style={{ backgroundColor: bg, borderRadius: 12 }}
      action={{
        label: 'OK',
        textColor: AppColors.white,
        onPress: () => dispatch(hideSnackbar()),
      }}
    >
      {snackbar.message}
    </Snackbar>
  );
};

export default function App() {
  return (
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <PaperProvider theme={theme}>
          <SafeAreaProvider>
            <StatusBar barStyle="dark-content" backgroundColor={AppColors.background} />
            <RootNavigator />
            <GlobalSnackbar />
          </SafeAreaProvider>
        </PaperProvider>
      </PersistGate>
    </ReduxProvider>
  );
}
