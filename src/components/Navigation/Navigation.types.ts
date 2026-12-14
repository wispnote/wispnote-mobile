import { ReactElement } from 'react';
import { RouteProp } from '@react-navigation/native';

import { TDashboardBackgroundGradientProps } from 'components/DashboardBackgroundGradient/DashboardBackgroundGradient.types';

import { TBlurTargetRef } from 'context/BlurTargetProvider/BlurTargetProvider.types';
import { TRootStackParams } from 'screens/AppNavigation.types';

export type TNavigationHeaderProfileProps = {
  onPress: () => void;
};

export type TScreenGradientRouteParams = {
  screenGradient?: TDashboardBackgroundGradientProps;
};

export type TNavigationScreenGradientLayoutProps = {
  route: RouteProp<TRootStackParams>;
  children: ReactElement;
};

export type TNavigationHeaderBlurBackgroundProps = {
  blurTarget?: TBlurTargetRef;
};
