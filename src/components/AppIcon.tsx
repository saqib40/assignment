import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppColors } from '../theme/colors';

export type AppIconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

interface AppIconProps {
  name: AppIconName;
  size?: number;
  color?: string;
}

export const AppIcon: React.FC<AppIconProps> = ({
  name,
  size = 20,
  color = AppColors.primaryText,
}) => {
  return <MaterialCommunityIcons name={name} size={size} color={color} />;
};