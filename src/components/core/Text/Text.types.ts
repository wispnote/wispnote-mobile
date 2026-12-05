import { ReactNode } from 'react';
import { TextProps as NativeTextProps } from 'react-native';
import { TextProps } from '@shopify/restyle';
import { TransProps } from 'react-i18next';

import { TTextVariantKeys, TTheme, TThemeColorKey } from 'theme/theme.types';
import { TI18nId } from 'types/common';

export type TTextProps = {
  textId?: TI18nId;
  children?: ReactNode;
  values?: Record<string, unknown>;
  variant?: TTextVariantKeys;
  color?: TThemeColorKey;
  components?: TransProps<TI18nId>['components'];
} & Omit<TextProps<TTheme>, 'variant' | 'color'> &
  NativeTextProps;
