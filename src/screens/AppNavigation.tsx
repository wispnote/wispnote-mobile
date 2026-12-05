import React from 'react';
import { createNavigationContainerRef, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '@shopify/restyle';
import { useTranslation } from 'react-i18next';

import { useAuthContext } from 'context/AuthProvider';
import useSharedContentListener from 'hooks/useSharedContentListener';
import Register from 'screens/Auth/Register';
import SignIn from 'screens/Auth/SignIn';
import VerifyEmail from 'screens/Auth/VerifyEmail';
import Chat from 'screens/Chat';
import Home from 'screens/Home';
import { TTheme } from 'theme/theme.types';

import { TRootStackParams } from './AppNavigation.types';

export const navigationRef = createNavigationContainerRef<TRootStackParams>();

const RootStack = createNativeStackNavigator<TRootStackParams>();

function AppNavigation() {
  const { colors } = useTheme<TTheme>();
  const { t } = useTranslation();
  const { authState } = useAuthContext();

  useSharedContentListener();

  function renderAuthScreens() {
    return (
      <RootStack.Group screenOptions={{ title: '' }}>
        <RootStack.Screen name="SignIn" component={SignIn} />
        <RootStack.Screen name="Register" component={Register} />
        <RootStack.Screen name="VerifyEmail" component={VerifyEmail} />
      </RootStack.Group>
    );
  }

  function renderAppScreens() {
    return (
      <RootStack.Group>
        <RootStack.Screen
          name="Home"
          component={Home}
          options={{ title: t('screens.home.title') }}
        />
        <RootStack.Screen
          name="Chat"
          component={Chat}
          options={{ title: t('screens.chat.title') }}
        />
      </RootStack.Group>
    );
  }

  if (authState.isInitialising) {
    return null;
  }

  return (
    <NavigationContainer ref={navigationRef}>
      <RootStack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.backgroundPrimary },
          headerTintColor: colors.textPrimary,
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.backgroundPrimary },
        }}>
        {authState.isSignedIn ? renderAppScreens() : renderAuthScreens()}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigation;
