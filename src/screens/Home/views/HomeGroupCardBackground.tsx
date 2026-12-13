import React from 'react';
import { StyleSheet } from 'react-native';
import { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useTheme } from '@shopify/restyle';

import Svg from 'components/Svg';

import { TTheme } from 'theme/theme.types';

import {
  GROUP_CARD_GRADIENT_MIDDLE,
  GROUP_CARD_HEIGHT,
  GROUP_CARD_HIGHLIGHT_OPACITY,
  GROUP_CARD_SHADE_OPACITY,
  GROUP_CARD_WIDTH,
} from '../Home.constants';
import { THomeGroupCardBackgroundProps } from '../Home.types';

function HomeGroupCardBackground({ noteGroupId }: THomeGroupCardBackgroundProps) {
  const { colors } = useTheme<TTheme>();
  const gradientId = `groupCardGradient-${noteGroupId}`;

  return (
    <Svg
      width={GROUP_CARD_WIDTH}
      height={GROUP_CARD_HEIGHT}
      style={StyleSheet.absoluteFill}
      pointerEvents="none">
      <Defs>
        <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <Stop
            offset="0"
            stopColor={colors.gradientShade}
            stopOpacity={GROUP_CARD_SHADE_OPACITY}
          />
          <Stop
            offset={GROUP_CARD_GRADIENT_MIDDLE}
            stopColor={colors.gradientShade}
            stopOpacity="0"
          />
          <Stop
            offset={GROUP_CARD_GRADIENT_MIDDLE}
            stopColor={colors.textOnColor}
            stopOpacity="0"
          />
          <Stop
            offset="1"
            stopColor={colors.textOnColor}
            stopOpacity={GROUP_CARD_HIGHLIGHT_OPACITY}
          />
        </LinearGradient>
      </Defs>
      <Rect
        x="0"
        y="0"
        width={GROUP_CARD_WIDTH}
        height={GROUP_CARD_HEIGHT}
        fill={`url(#${gradientId})`}
      />
    </Svg>
  );
}

export default HomeGroupCardBackground;
