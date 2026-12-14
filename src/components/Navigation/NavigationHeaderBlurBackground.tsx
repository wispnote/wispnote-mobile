import React from 'react';
import { StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';

import { useThemeContext } from 'context/ThemeProvider';
import { getBlurViewTintByTheme } from 'enums/Theme';

import { HEADER_BLUR_INTENSITY } from './Navigation.constants';
import { TNavigationHeaderBlurBackgroundProps } from './Navigation.types';

function NavigationHeaderBlurBackground({ blurTarget }: TNavigationHeaderBlurBackgroundProps) {
  const { themeState } = useThemeContext();

  return (
    <BlurView
      blurTarget={blurTarget}
      tint={getBlurViewTintByTheme(themeState.activeTheme)}
      intensity={HEADER_BLUR_INTENSITY}
      blurMethod="dimezisBlurView"
      style={StyleSheet.absoluteFill}
    />
  );
}

export default NavigationHeaderBlurBackground;
