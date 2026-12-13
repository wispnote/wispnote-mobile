import { NavigatorScreenParams } from '@react-navigation/native';

import { TBottomTabParams } from 'components/BottomTabBarNavigator/BottomTabBarNavigator.types';

export type THomeScreensParams = {
  Dashboard: NavigatorScreenParams<TBottomTabParams> | undefined;
  Home: undefined;
};
