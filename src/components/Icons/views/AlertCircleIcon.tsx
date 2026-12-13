import React from 'react';
import { Path } from 'react-native-svg';
import { useTheme } from '@shopify/restyle';

import Svg from 'components/Svg';

import { TTheme } from 'theme/theme.types';
import { TIconProps } from 'types/icon';

function AlertCircleIcon({
  width = 24,
  height = 24,
  iconColor = 'textPrimary',
  strokeWidth = 2,
}: TIconProps) {
  const { colors } = useTheme<TTheme>();

  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 8V12M12 16H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
        stroke={colors[iconColor]}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default AlertCircleIcon;
