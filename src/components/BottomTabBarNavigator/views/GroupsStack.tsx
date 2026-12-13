import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import { NavigationScreenGradientLayout } from 'components/Navigation';

import { TRootStackParams } from 'screens/AppNavigation.types';
import Groups from 'screens/Groups';

import useTabStackScreenOptions from '../BottomTabBarNavigator.hooks';

const Stack = createNativeStackNavigator<TRootStackParams>();

function GroupsStack() {
  const { t } = useTranslation();
  const screenOptions = useTabStackScreenOptions();

  return (
    <Stack.Navigator screenLayout={NavigationScreenGradientLayout} screenOptions={screenOptions}>
      <Stack.Screen
        name="Groups"
        component={Groups}
        options={{ title: t('screens.groups.title') }}
      />
    </Stack.Navigator>
  );
}

export default GroupsStack;
