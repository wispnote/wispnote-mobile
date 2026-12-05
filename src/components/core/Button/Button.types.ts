import { FC } from 'react';
import { PressableProps } from 'react-native';

import { TTextProps } from 'components/core/Text/Text.types';

import { TSpacing, TTextVariantKeys, TThemeColorKey } from 'theme/theme.types';
import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

export type TButtonVariants = 'primary' | 'secondary' | 'ghost' | 'error';
export type TButtonStates = 'default' | 'onTap' | 'disabled';
export type TButtonSize = 'small' | 'medium' | 'large';

export type TButtonProps = {
  labelId: TI18nId;
  labelValues?: TTextProps['values'];
  leftIcon?: FC<TIconProps>;
  variant?: TButtonVariants;
  size?: TButtonSize;
  loading?: boolean;
  block?: boolean;
} & PressableProps;

export type TButtonVariantStyle = {
  background: TThemeColorKey;
  text: TThemeColorKey;
};

export type TButtonVariantMap = Record<TButtonVariants, Record<TButtonStates, TButtonVariantStyle>>;

export type TButtonSizeProperty = {
  minHeight: number;
  paddingHorizontal: keyof TSpacing;
  borderRadius: number;
  iconSize: number;
  textVariant: TTextVariantKeys;
};

export type TButtonSizeMap = Record<TButtonSize, TButtonSizeProperty>;

export type TButtonGetStyleParams = {
  variant: TButtonVariants;
  pressed: boolean;
  disabled: PressableProps['disabled'];
  loading: boolean;
};
