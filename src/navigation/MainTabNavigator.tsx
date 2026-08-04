import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  ScrollView,
  Text,
  LayoutChangeEvent,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/Tasks/HomeScreen';
import { CreateTaskScreen } from '../screens/Tasks/CreateTaskScreen';
import { SettingsScreen } from '../screens/Settings/SettingsScreen';
import { AppColors } from '../theme/colors';
import { AppIcon } from '../components/AppIcon';
import { MainTabParamList, RootStackParamList } from '../types/navigation.types';

type MainProps = NativeStackScreenProps<RootStackParamList, 'Main'>;
type HomeNav = React.ComponentProps<typeof HomeScreen>['navigation'];
type CreateNav = React.ComponentProps<typeof CreateTaskScreen>['navigation'];

interface TabDef {
  key: keyof MainTabParamList;
  index: number;
  label: string;
  icon: React.ComponentProps<typeof AppIcon>['name'];
  iconOutline: React.ComponentProps<typeof AppIcon>['name'];
}

const TABS: TabDef[] = [
  { key: 'HomeTab', index: 0, label: 'My Tasks', icon: 'home', iconOutline: 'home-outline' },
  { key: 'CreateTaskTab', index: 1, label: 'New Task', icon: 'plus-circle', iconOutline: 'plus-circle-outline' },
  { key: 'SettingsTab', index: 2, label: 'Settings', icon: 'cog', iconOutline: 'cog-outline' },
];

export const MainTabNavigator: React.FC<MainProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageWidth, setPageWidth] = useState(0);

  const goToIndex = useCallback(
    (index: number) => {
      setActiveIndex(index);
      if (pageWidth > 0) {
        scrollRef.current?.scrollTo({ x: index * pageWidth, animated: true });
      }
    },
    [pageWidth],
  );

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const width = e.nativeEvent.layout.width;
    setPageWidth(width);
    if (width > 0) {
      scrollRef.current?.scrollTo({ x: 0, animated: false });
    }
  }, []);

  const onMomentumEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (pageWidth <= 0) return;
      const index = Math.round(e.nativeEvent.contentOffset.x / pageWidth);
      setActiveIndex(Math.min(Math.max(index, 0), TABS.length - 1));
    },
    [pageWidth],
  );

  const homeNav = useMemo<HomeNav>(() => {
    const base = navigation as unknown as HomeNav;
    return {
      ...base,
      navigate: (name: keyof RootStackParamList | keyof MainTabParamList, params?: unknown) => {
        if (name === 'HomeTab') {
          goToIndex(0);
          return;
        }
        navigation.navigate(name as keyof RootStackParamList, params as never);
      },
    } as unknown as HomeNav;
  }, [navigation, goToIndex]);

  const createNav = useMemo<CreateNav>(() => {
    const base = navigation as unknown as CreateNav;
    return {
      ...base,
      navigate: (name: keyof RootStackParamList | keyof MainTabParamList, params?: unknown) => {
        if (name === 'HomeTab') {
          goToIndex(0);
          return;
        }
        navigation.navigate(name as keyof RootStackParamList, params as never);
      },
    } as unknown as CreateNav;
  }, [navigation, goToIndex]);

  const renderPage = (tab: TabDef, index: number, width: number) => {
    const content =
      index === 0 ? (
        <HomeScreen {...({ navigation: homeNav } as React.ComponentProps<typeof HomeScreen>)} />
      ) : index === 1 ? (
        <CreateTaskScreen {...({ navigation: createNav } as React.ComponentProps<typeof CreateTaskScreen>)} />
      ) : (
        <SettingsScreen />
      );
    return (
      <View key={tab.key} style={[styles.page, { width }]}>
        {content}
      </View>
    );
  };

  return (
    <View style={styles.container} onLayout={onLayout}>
      {pageWidth > 0 && (
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          bounces={false}
          showsHorizontalScrollIndicator={false}
          directionalLockEnabled
          onMomentumScrollEnd={onMomentumEnd}
          style={styles.pager}
          contentContainerStyle={{ width: pageWidth * TABS.length }}
        >
          {TABS.map((tab, i) => renderPage(tab, i, pageWidth))}
        </ScrollView>
      )}

      <View style={[styles.tabBar, { height: 76 + insets.bottom, paddingBottom: Math.max(insets.bottom, 12) }]}>
        {TABS.map((tab) => {
          const focused = activeIndex === tab.index;
          return (
            <Pressable
              key={tab.key}
              onPress={() => goToIndex(tab.index)}
              style={[styles.tabItem, styles.noOutline]}
              android_ripple={{ color: 'rgba(255,255,255,0)' }}
              focusable={false}
            >
              <View
                style={[
                  styles.pill,
                  focused && { borderColor: AppColors.primaryButton, backgroundColor: AppColors.selected },
                ]}
              >
                <AppIcon
                  name={focused ? tab.icon : tab.iconOutline}
                  size={20}
                  color={focused ? AppColors.primaryButton : AppColors.secondaryText}
                />
              </View>
              <Text style={[styles.label, focused && styles.labelActive]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  pager: {
    flex: 1,
  },
  page: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: AppColors.surface,
    borderTopWidth: 1,
    borderTopColor: AppColors.divider,
    paddingTop: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noOutline: {
    outlineStyle: 'solid',
    outlineWidth: 0,
    outlineColor: 'transparent',
  },
  pill: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: AppColors.secondaryText,
    marginTop: 3,
    lineHeight: 14,
    includeFontPadding: false,
  },
  labelActive: {
    color: AppColors.primaryButton,
  },
});