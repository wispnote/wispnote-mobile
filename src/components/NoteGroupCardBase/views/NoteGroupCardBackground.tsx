import React from 'react';
import { StyleSheet } from 'react-native';
import { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useTheme } from '@shopify/restyle';

import Svg from 'components/Svg';

import { TTheme } from 'theme/theme.types';

import {
  NOTE_GROUP_CARD_GRADIENT_MIDDLE,
  NOTE_GROUP_CARD_HIGHLIGHT_OPACITY,
  NOTE_GROUP_CARD_SHADE_OPACITY,
} from '../NoteGroupCardBase.constants';
import { TNoteGroupCardBackgroundProps } from '../NoteGroupCardBase.types';

function NoteGroupCardBackground({ noteGroupId, size }: TNoteGroupCardBackgroundProps) {
  const { colors } = useTheme<TTheme>();
  const gradientId = `noteGroupCardGradient-${noteGroupId}`;

  return (
    <Svg
      width={size.width}
      height={size.height}
      style={StyleSheet.absoluteFill}
      pointerEvents="none">
      <Defs>
        <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <Stop
            offset="0"
            stopColor={colors.gradientShade}
            stopOpacity={NOTE_GROUP_CARD_SHADE_OPACITY}
          />
          <Stop
            offset={NOTE_GROUP_CARD_GRADIENT_MIDDLE}
            stopColor={colors.gradientShade}
            stopOpacity="0"
          />
          <Stop
            offset={NOTE_GROUP_CARD_GRADIENT_MIDDLE}
            stopColor={colors.textOnColor}
            stopOpacity="0"
          />
          <Stop
            offset="1"
            stopColor={colors.textOnColor}
            stopOpacity={NOTE_GROUP_CARD_HIGHLIGHT_OPACITY}
          />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width={size.width} height={size.height} fill={`url(#${gradientId})`} />
    </Svg>
  );
}

export default NoteGroupCardBackground;
