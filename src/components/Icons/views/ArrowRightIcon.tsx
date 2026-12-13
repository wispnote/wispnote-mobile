import React from 'react';
import { Path } from 'react-native-svg';
import { useTheme } from '@shopify/restyle';

import Svg from 'components/Svg';

import { TTheme } from 'theme/theme.types';
import { TIconProps } from 'types/icon';

function ArrowRightIcon({
  width = 24,
  height = 24,
  iconColor = 'textPrimary',
  strokeWidth = 2,
}: TIconProps) {
  const { colors } = useTheme<TTheme>();

  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12H19M19 12L12 5M19 12L12 19"
        stroke={colors[iconColor]}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default ArrowRightIcon;
