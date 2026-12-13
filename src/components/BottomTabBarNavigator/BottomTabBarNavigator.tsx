import React from 'react';
import { Platform } from 'react-native';
import { createNativeBottomTabNavigator } from '@bottom-tabs/react-navigation';
import { useTheme } from '@shopify/restyle';
import { useTranslation } from 'react-i18next';

import withColorAlpha from 'helpers/withColorAlpha';
import { TTheme } from 'theme/theme.types';

import {
  TAB_ACTIVE_INDICATOR_ALPHA,
  TAB_BAR_ICONS,
  TAB_LABEL_FONT_SIZE,
} from './BottomTabBarNavigator.constants';
import { TBottomTabParams } from './BottomTabBarNavigator.types';
import GroupsStack from './views/GroupsStack';
import HomeStack from './views/HomeStack';
import NotesStack from './views/NotesStack';
import SourcesStack from './views/SourcesStack';

const Tab = createNativeBottomTabNavigator<TBottomTabParams>();

function BottomTabBarNavigator() {
  const { colors } = useTheme<TTheme>();
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      initialRouteName="HomeStack"
      labeled
      tabBarActiveTintColor={colors.accent}
      tabBarInactiveTintColor={colors.textSecondary}
      activeIndicatorColor={withColorAlpha(colors.accent, TAB_ACTIVE_INDICATOR_ALPHA)}
      tabLabelStyle={{ fontSize: TAB_LABEL_FONT_SIZE }}
      tabBarStyle={Platform.select({
        android: { backgroundColor: colors.backgroundTertiary },
      })}>
      <Tab.Screen
        name="HomeStack"
        component={HomeStack}
        options={{
          tabBarLabel: t('label.home'),
          tabBarButtonTestID: 'homeTabBarButton',
          tabBarIcon: () => TAB_BAR_ICONS.HomeStack,
        }}
      />
      <Tab.Screen
        name="NotesStack"
        component={NotesStack}
        options={{
          tabBarLabel: t('label.notes'),
          tabBarButtonTestID: 'notesTabBarButton',
          tabBarIcon: () => TAB_BAR_ICONS.NotesStack,
        }}
      />
      <Tab.Screen
        name="SourcesStack"
        component={SourcesStack}
        options={{
          tabBarLabel: t('label.sources'),
          tabBarButtonTestID: 'sourcesTabBarButton',
          tabBarIcon: () => TAB_BAR_ICONS.SourcesStack,
        }}
      />
      <Tab.Screen
        name="GroupsStack"
        component={GroupsStack}
        options={{
          tabBarLabel: t('label.groups'),
          tabBarButtonTestID: 'groupsTabBarButton',
          tabBarIcon: () => TAB_BAR_ICONS.GroupsStack,
        }}
      />
    </Tab.Navigator>
  );
}

export default BottomTabBarNavigator;
