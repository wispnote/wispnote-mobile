import { ReactNode } from 'react';
import { ScrollViewProps, StyleProp, ViewStyle } from 'react-native';

import { TSpacing, TThemeColorKey } from 'theme/theme.types';

export type TScrollViewProps = {
  children: ReactNode;
  backgroundColor?: TThemeColorKey;
  paddingHorizontal?: keyof TSpacing;
  paddingTop?: keyof TSpacing;
  keyboardAware?: boolean;
  bottomOffset?: number;
  contentStyle?: StyleProp<ViewStyle>;
} & Omit<ScrollViewProps, 'contentContainerStyle'>;
