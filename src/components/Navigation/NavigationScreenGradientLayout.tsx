import React from 'react';

import DashboardBackgroundGradient from 'components/DashboardBackgroundGradient';

import { IS_ANDROID } from 'constants/platform';
import BlurTargetProvider from 'context/BlurTargetProvider';
import { SCREEN_GRADIENTS } from 'screens/AppNavigation.constants';

import {
  TNavigationScreenGradientLayoutProps,
  TScreenGradientRouteParams,
} from './Navigation.types';

function NavigationScreenGradientLayout({ route, children }: TNavigationScreenGradientLayoutProps) {
  const routeParams = route.params as TScreenGradientRouteParams | undefined;
  const gradientProps = routeParams?.screenGradient ?? SCREEN_GRADIENTS[route.name];

  const content = (
    <>
      {gradientProps && <DashboardBackgroundGradient {...gradientProps} />}
      {children}
    </>
  );

  return IS_ANDROID ? <BlurTargetProvider>{content}</BlurTargetProvider> : content;
}

export default NavigationScreenGradientLayout;
