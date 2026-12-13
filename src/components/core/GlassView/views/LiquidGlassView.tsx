import React from 'react';
import { GlassView as NativeGlassView } from 'expo-glass-effect';
import { useTheme } from '@shopify/restyle';

import { useThemeContext } from 'context/ThemeProvider';
import { TTheme } from 'theme/theme.types';

import { TLiquidGlassViewProps } from '../GlassView.types';

function LiquidGlassView({
  effectStyle = 'regular',
  tintColor,
  isInteractive = false,
  style,
  children,
  ...rest
}: TLiquidGlassViewProps) {
  const { colors } = useTheme<TTheme>();
  const { themeState } = useThemeContext();

  return (
    <NativeGlassView
      key={themeState.activeTheme}
      glassEffectStyle={effectStyle}
      isInteractive={isInteractive}
      tintColor={tintColor ? colors[tintColor] : undefined}
      colorScheme={themeState.activeTheme}
      style={style}
      {...rest}>
      {children}
    </NativeGlassView>
  );
}

export default LiquidGlassView;
