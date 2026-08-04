import { NavigatorScreenParams } from '@react-navigation/native';
import { Task } from './task.types';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  CreateTaskTab: undefined;
  SettingsTab: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  TaskDetails: { taskId: string };
  EditTask: { task: Task };
};

export type AppNavParamList = MainTabParamList & RootStackParamList;
