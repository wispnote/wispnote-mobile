import { ViewProps } from 'react-native';
import { GlassStyle } from 'expo-glass-effect';

import { TThemeColorKey } from 'theme/theme.types';

export type TGlassEffectStyle = Extract<GlassStyle, 'clear' | 'regular'>;

export type TGlassViewProps = {
  effectStyle?: TGlassEffectStyle;
  tintColor?: TThemeColorKey;
  fallbackTintColor?: TThemeColorKey;
  isInteractive?: boolean;
  pressed?: boolean;
} & ViewProps;

export type TLiquidGlassViewProps = Omit<TGlassViewProps, 'fallbackTintColor' | 'pressed'>;

export type TGlassFallbackViewProps = Omit<TGlassViewProps, 'effectStyle'>;

export type TGlassFallbackStates = 'default' | 'onTap';
