import { TThemeColorKey } from 'theme/theme.types';

export type TDashboardBackgroundGradientVariant = 'home' | 'profile';

export type TDashboardBackgroundGradientSize = 'half' | 'full';

export type TDashboardBackgroundGradientProps = {
  variant: TDashboardBackgroundGradientVariant;
  size?: TDashboardBackgroundGradientSize;
};

export type TDashboardBackgroundGradientColors = {
  startColor: TThemeColorKey;
  endColor: TThemeColorKey;
};

export type TDashboardBackgroundGradientSizeConfig = {
  heightPercent: number;
  ellipseWidthToHeightRatio: number;
};
