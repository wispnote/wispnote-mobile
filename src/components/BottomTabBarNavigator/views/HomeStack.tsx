import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import { NavigationScreenGradientLayout } from 'components/Navigation';

import { TRootStackParams } from 'screens/AppNavigation.types';
import Home from 'screens/Home';

import useTabStackScreenOptions from '../BottomTabBarNavigator.hooks';

const Stack = createNativeStackNavigator<TRootStackParams>();

function HomeStack() {
  const { t } = useTranslation();
  const screenOptions = useTabStackScreenOptions();

  return (
    <Stack.Navigator screenLayout={NavigationScreenGradientLayout} screenOptions={screenOptions}>
      <Stack.Screen name="Home" component={Home} options={{ title: t('screens.home.title') }} />
    </Stack.Navigator>
  );
}

export default HomeStack;
