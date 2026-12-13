import { Platform } from 'react-native';

import {
  TDashboardBackgroundGradientColors,
  TDashboardBackgroundGradientSize,
  TDashboardBackgroundGradientSizeConfig,
  TDashboardBackgroundGradientVariant,
} from './DashboardBackgroundGradient.types';

export const DASHBOARD_BACKGROUND_GRADIENT_ID = 'gradientBackground';

export const DASHBOARD_BACKGROUND_GRADIENT_VARIANT_COLORS: Record<
  TDashboardBackgroundGradientVariant,
  TDashboardBackgroundGradientColors
> = {
  home: { startColor: 'headerHomeStart', endColor: 'headerHomeEnd' },
  profile: { startColor: 'headerProfileStart', endColor: 'headerHomeEnd' },
};

export const DASHBOARD_BACKGROUND_GRADIENT_SIZE_CONFIG: Record<
  TDashboardBackgroundGradientSize,
  TDashboardBackgroundGradientSizeConfig
> = {
  half: {
    heightPercent: Platform.select({ ios: 0.5, default: 0.3 }),
    ellipseWidthToHeightRatio: 0.8,
  },
  full: {
    heightPercent: Platform.select({ ios: 1, default: 0.8 }),
    ellipseWidthToHeightRatio: 0.4,
  },
};

export const DASHBOARD_BACKGROUND_GRADIENT_PEAK_OPACITY = Platform.select({
  ios: 0.4,
  default: 0.2,
});
