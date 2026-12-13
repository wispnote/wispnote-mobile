import React, { memo } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { useTheme } from '@shopify/restyle';

import Svg from 'components/Svg';

import { TTheme } from 'theme/theme.types';

import {
  DASHBOARD_BACKGROUND_GRADIENT_ID,
  DASHBOARD_BACKGROUND_GRADIENT_PEAK_OPACITY,
  DASHBOARD_BACKGROUND_GRADIENT_SIZE_CONFIG,
  DASHBOARD_BACKGROUND_GRADIENT_VARIANT_COLORS,
} from './DashboardBackgroundGradient.constants';
import { TDashboardBackgroundGradientProps } from './DashboardBackgroundGradient.types';

function DashboardBackgroundGradient({
  variant,
  size = 'half',
}: TDashboardBackgroundGradientProps) {
  const { colors } = useTheme<TTheme>();
  const { width, height: screenHeight } = useWindowDimensions();

  const { startColor, endColor } = DASHBOARD_BACKGROUND_GRADIENT_VARIANT_COLORS[variant];
  const { heightPercent, ellipseWidthToHeightRatio } =
    DASHBOARD_BACKGROUND_GRADIENT_SIZE_CONFIG[size];

  const bandHeight = screenHeight * heightPercent;
  const ellipseRx = bandHeight * ellipseWidthToHeightRatio;
  const centerX = width / 2;

  return (
    <Svg
      width={width}
      height={bandHeight}
      viewBox={`0 0 ${width} ${bandHeight}`}
      style={styles.gradient}
      pointerEvents="none">
      <Defs>
        <RadialGradient
          id={DASHBOARD_BACKGROUND_GRADIENT_ID}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform={`matrix(${ellipseRx} 0 0 ${bandHeight} ${centerX} 0)`}>
          <Stop
            offset="0"
            stopColor={colors[startColor]}
            stopOpacity={DASHBOARD_BACKGROUND_GRADIENT_PEAK_OPACITY}
          />
          <Stop offset="1" stopColor={colors[endColor]} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect
        x="0"
        y="0"
        width={width}
        height={bandHeight}
        fill={`url(#${DASHBOARD_BACKGROUND_GRADIENT_ID})`}
      />
    </Svg>
  );
}

export default memo(DashboardBackgroundGradient);

const styles = StyleSheet.create({
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
