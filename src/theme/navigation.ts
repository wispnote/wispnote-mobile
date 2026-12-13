import { NativeStackNavigationOptions } from '@react-navigation/native-stack';

import { IS_IOS } from 'constants/platform';

export const HEADER_TITLE_STYLE: NativeStackNavigationOptions['headerTitleStyle'] = {
  fontWeight: '600',
  fontSize: 16,
};

export const DEFAULT_STACK_NAVIGATION_OPTIONS: NativeStackNavigationOptions = {
  headerTransparent: true,
  headerBlurEffect: 'systemUltraThinMaterialLight',
  headerTitleStyle: HEADER_TITLE_STYLE,
  headerShadowVisible: false,
  headerBackVisible: false,
  headerBackButtonDisplayMode: 'minimal',
  headerTitleAlign: 'center',
};

export const SLIDE_FROM_RIGHT_ANIMATION = IS_IOS ? 'simple_push' : 'slide_from_right';
