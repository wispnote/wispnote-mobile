import { FC } from 'react';
import { PressableProps, StyleProp, ViewStyle } from 'react-native';

import { TTextProps } from 'components/core/Text/Text.types';

import { TTextVariantKeys, TThemeColorKey } from 'theme/theme.types';
import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

export type TTextLinkVariants = 'default' | 'natural' | 'danger';
export type TTextLinkSize = 'small' | 'medium' | 'large';

export type TTextLinkProps = {
  labelId: TI18nId;
  labelValues?: TTextProps['values'];
  labelProps?: TTextProps;
  leftIcon?: FC<TIconProps>;
  leftIconProps?: TIconProps;
  rightIcon?: FC<TIconProps>;
  variant?: TTextLinkVariants;
  size?: TTextLinkSize;
  loading?: boolean;
  block?: boolean;
  bottomOutline?: boolean;
  autoHeight?: boolean;
  style?: StyleProp<ViewStyle>;
} & Omit<PressableProps, 'style' | 'children'>;

export type TTextLinkVariantMap = Record<TTextLinkVariants, TThemeColorKey>;

export type TTextLinkSizeProperty = {
  minHeight: number;
  iconSize: number;
  textVariant: TTextVariantKeys;
};

export type TTextLinkSizeMap = Record<TTextLinkSize, TTextLinkSizeProperty>;

export type TTextLinkGetOpacityParams = {
  pressed: boolean;
  disabled: PressableProps['disabled'];
  loading: boolean;
};
