import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SnackbarState {
  visible: boolean;
  message: string;
  type?: 'info' | 'success' | 'error';
}

export interface UIState {
  darkMode: boolean;
  snackbar: SnackbarState;
  filterModalVisible: boolean;
}

const initialState: UIState = {
  darkMode: false,
  snackbar: {
    visible: false,
    message: '',
    type: 'info',
  },
  filterModalVisible: false,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    showSnackbar: (
      state,
      action: PayloadAction<{ message: string; type?: 'info' | 'success' | 'error' }>
    ) => {
      state.snackbar = {
        visible: true,
        message: action.payload.message,
        type: action.payload.type || 'info',
      };
    },
    hideSnackbar: (state) => {
      state.snackbar.visible = false;
    },
    setFilterModalVisible: (state, action: PayloadAction<boolean>) => {
      state.filterModalVisible = action.payload;
    },
  },
});

export const { toggleDarkMode, showSnackbar, hideSnackbar, setFilterModalVisible } = uiSlice.actions;
export default uiSlice.reducer;
