import React from 'react';

import DashboardBackgroundGradient from 'components/DashboardBackgroundGradient';

import { SCREEN_GRADIENTS } from 'screens/AppNavigation.constants';

import {
  TNavigationScreenGradientLayoutProps,
  TScreenGradientRouteParams,
} from './Navigation.types';

function NavigationScreenGradientLayout({ route, children }: TNavigationScreenGradientLayoutProps) {
  const routeParams = route.params as TScreenGradientRouteParams | undefined;
  const gradientProps = routeParams?.screenGradient ?? SCREEN_GRADIENTS[route.name];

  return (
    <>
      {gradientProps && <DashboardBackgroundGradient {...gradientProps} />}
      {children}
    </>
  );
}

export default NavigationScreenGradientLayout;
