import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import { NavigationScreenGradientLayout } from 'components/Navigation';

import { TRootStackParams } from 'screens/AppNavigation.types';
import Sources from 'screens/Sources';

import useTabStackScreenOptions from '../BottomTabBarNavigator.hooks';

const Stack = createNativeStackNavigator<TRootStackParams>();

function SourcesStack() {
  const { t } = useTranslation();
  const screenOptions = useTabStackScreenOptions();

  return (
    <Stack.Navigator screenLayout={NavigationScreenGradientLayout} screenOptions={screenOptions}>
      <Stack.Screen
        name="Sources"
        component={Sources}
        options={{ title: t('screens.sources.title') }}
      />
    </Stack.Navigator>
  );
}

export default SourcesStack;
