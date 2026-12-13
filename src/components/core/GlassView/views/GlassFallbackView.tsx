import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { useTheme } from '@shopify/restyle';

import { TTheme } from 'theme/theme.types';

import {
  GLASS_FALLBACK_COLOR_DURATION,
  GLASS_FALLBACK_OPACITY_STATE_MAP,
  GLASS_FALLBACK_PRESS_SCALE,
  GLASS_FALLBACK_SHADOW,
  GLASS_FALLBACK_SPRING_CONFIG,
} from '../GlassView.constants';
import { TGlassFallbackViewProps } from '../GlassView.types';

function GlassFallbackView({
  tintColor,
  fallbackTintColor,
  isInteractive = false,
  pressed = false,
  style,
  children,
  ...rest
}: TGlassFallbackViewProps) {
  const { colors } = useTheme<TTheme>();
  const targetColor = colors[fallbackTintColor ?? tintColor ?? 'backgroundPrimary'];
  const opacity = GLASS_FALLBACK_OPACITY_STATE_MAP[isInteractive && pressed ? 'onTap' : 'default'];

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: isInteractive
          ? withSpring(pressed ? GLASS_FALLBACK_PRESS_SCALE : 1, GLASS_FALLBACK_SPRING_CONFIG)
          : 1,
      },
    ],
  }));

  const animatedFillStyle = useAnimatedStyle(() => ({
    backgroundColor: isInteractive
      ? withTiming(targetColor, { duration: GLASS_FALLBACK_COLOR_DURATION })
      : targetColor,
    opacity: isInteractive
      ? withTiming(opacity, { duration: GLASS_FALLBACK_COLOR_DURATION })
      : opacity,
  }));

  return (
    <Animated.View style={[style, animatedStyle]} {...rest}>
      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          GLASS_FALLBACK_SHADOW,
          {
            borderRadius: StyleSheet.flatten(style)?.borderRadius as number | undefined,
            shadowColor: colors.glassFallbackShadow,
          },
          animatedFillStyle,
        ]}
      />
      {children}
    </Animated.View>
  );
}

export default GlassFallbackView;
