import { ReactNode } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollViewProps,
  StyleProp,
  ViewStyle,
} from 'react-native';

import { TSpacing, TThemeColorKey } from 'theme/theme.types';

export type TScrollViewProps = {
  children: ReactNode;
  backgroundColor?: TThemeColorKey;
  paddingHorizontal?: keyof TSpacing;
  paddingTop?: keyof TSpacing;
  keyboardAware?: boolean;
  bottomOffset?: number;
  contentStyle?: StyleProp<ViewStyle>;
  headerListenerActivated?: boolean;
  navigationOffsetActivated?: boolean;
  onScrollHandlerCallback?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
} & Omit<ScrollViewProps, 'contentContainerStyle'>;

export type TScrollViewBaseProps = Omit<
  TScrollViewProps,
  'headerListenerActivated' | 'onScrollHandlerCallback'
>;

export type TScrollViewWithScrollListenerProps = Omit<TScrollViewProps, 'headerListenerActivated'>;
