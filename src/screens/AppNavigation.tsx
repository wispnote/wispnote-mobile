import React from 'react';
import {
  createNavigationContainerRef,
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '@shopify/restyle';
import { useTranslation } from 'react-i18next';

import BottomTabBarNavigator from 'components/BottomTabBarNavigator';
import { NavigationScreenGradientLayout } from 'components/Navigation';

import { useMemberSetting } from 'api/memberSettings';
import { useAuthContext } from 'context/AuthProvider';
import { useThemeContext } from 'context/ThemeProvider';
import Theme, { getHeaderBlurStyleByTheme } from 'enums/Theme';
import useHeaderButtons from 'hooks/useHeaderButtons';
import useSharedContentListener from 'hooks/useSharedContentListener';
import AiPermission from 'screens/AiPermission';
import Register from 'screens/Auth/Register';
import SignIn from 'screens/Auth/SignIn';
import VerifyEmail from 'screens/Auth/VerifyEmail';
import Chat from 'screens/Chat';
import GroupAutomation from 'screens/Groups/GroupAutomation';
import GroupCreate from 'screens/Groups/GroupCreate';
import GroupDetail from 'screens/Groups/GroupDetail';
import NoteDetail from 'screens/Notes/NoteDetail';
import Settings from 'screens/Settings';
import DeleteAccount from 'screens/Settings/DeleteAccount';
import SourceDetail from 'screens/Sources/SourceDetail';
import {
  DEFAULT_STACK_NAVIGATION_OPTIONS,
  HEADER_TITLE_STYLE,
  SLIDE_FROM_RIGHT_ANIMATION,
} from 'theme/navigation';
import { TTheme } from 'theme/theme.types';

import { TRootStackParams } from './AppNavigation.types';

export const navigationRef = createNavigationContainerRef<TRootStackParams>();

const RootStack = createNativeStackNavigator<TRootStackParams>();

function AppNavigation() {
  const { colors } = useTheme<TTheme>();
  const { t } = useTranslation();
  const { authState } = useAuthContext();
  const { themeState } = useThemeContext();
  const { renderLeftButtons } = useHeaderButtons();
  const { data: memberSetting } = useMemberSetting({
    queryParams: { enabled: authState.isSignedIn },
  });
  const isAiPermissionPending = !!memberSetting && memberSetting.aiProcessingEnabled === undefined;
  const navigationTheme = themeState.activeTheme === Theme.DARK ? DarkTheme : DefaultTheme;

  useSharedContentListener();

  function renderAuthScreens() {
    return (
      <RootStack.Group
        screenOptions={({ navigation }) => ({
          title: '',
          ...renderLeftButtons([
            { type: 'button', icon: 'backIcon', onPress: () => navigation.goBack() },
          ]),
        })}>
        <RootStack.Screen name="SignIn" component={SignIn} options={renderLeftButtons([])} />
        <RootStack.Screen name="Register" component={Register} />
        <RootStack.Screen name="VerifyEmail" component={VerifyEmail} />
      </RootStack.Group>
    );
  }

  function renderAiPermissionScreen() {
    return (
      <RootStack.Screen
        name="AiPermission"
        component={AiPermission}
        options={{ headerShown: false }}
      />
    );
  }

  function renderSignedInScreens() {
    return isAiPermissionPending ? renderAiPermissionScreen() : renderAppScreens();
  }

  function renderAppScreens() {
    return (
      <RootStack.Group
        screenOptions={({ navigation }) =>
          renderLeftButtons([
            { type: 'button', icon: 'backIcon', onPress: () => navigation.goBack() },
          ])
        }>
        <RootStack.Screen
          name="Dashboard"
          component={BottomTabBarNavigator}
          options={{ headerShown: false }}
        />
        <RootStack.Screen
          name="Chat"
          component={Chat}
          options={{ title: t('screens.chat.title') }}
        />
        <RootStack.Screen
          name="GroupCreate"
          component={GroupCreate}
          options={{ title: t('screens.groupCreate.title') }}
        />
        <RootStack.Screen
          name="GroupDetail"
          component={GroupDetail}
          options={{ title: t('screens.groupDetail.title') }}
        />
        <RootStack.Screen
          name="GroupAutomation"
          component={GroupAutomation}
          options={{ title: t('screens.groupAutomation.title') }}
        />
        <RootStack.Screen
          name="NoteDetail"
          component={NoteDetail}
          options={{ title: t('screens.noteDetail.title') }}
        />
        <RootStack.Screen
          name="SourceDetail"
          component={SourceDetail}
          options={{ title: t('screens.sourceDetail.title') }}
        />
        <RootStack.Screen
          name="Settings"
          component={Settings}
          options={{ title: t('screens.settings.title') }}
        />
        <RootStack.Screen
          name="DeleteAccount"
          component={DeleteAccount}
          options={{ title: t('screens.deleteAccount.title') }}
        />
      </RootStack.Group>
    );
  }

  if (authState.isInitialising) {
    return null;
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={{
        ...navigationTheme,
        colors: {
          ...navigationTheme.colors,
          background: colors.backgroundPrimary,
        },
      }}>
      <RootStack.Navigator
        screenOptions={{
          ...DEFAULT_STACK_NAVIGATION_OPTIONS,
          animation: SLIDE_FROM_RIGHT_ANIMATION,
          presentation: 'card',
          headerStyle: { backgroundColor: colors.transparent },
          headerTitleStyle: { ...HEADER_TITLE_STYLE, color: colors.textPrimary },
          headerBlurEffect: getHeaderBlurStyleByTheme(themeState.activeTheme),
        }}
        screenLayout={NavigationScreenGradientLayout}>
        {authState.isSignedIn ? renderSignedInScreens() : renderAuthScreens()}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigation;
