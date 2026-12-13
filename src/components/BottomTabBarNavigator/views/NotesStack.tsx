import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import { NavigationScreenGradientLayout } from 'components/Navigation';

import { TRootStackParams } from 'screens/AppNavigation.types';
import Notes from 'screens/Notes';

import useTabStackScreenOptions from '../BottomTabBarNavigator.hooks';

const Stack = createNativeStackNavigator<TRootStackParams>();

function NotesStack() {
  const { t } = useTranslation();
  const screenOptions = useTabStackScreenOptions();

  return (
    <Stack.Navigator screenLayout={NavigationScreenGradientLayout} screenOptions={screenOptions}>
      <Stack.Screen name="Notes" component={Notes} options={{ title: t('screens.notes.title') }} />
    </Stack.Navigator>
  );
}

export default NotesStack;
