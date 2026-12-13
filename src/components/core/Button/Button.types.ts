import { FC, ReactNode } from 'react';
import { PressableProps } from 'react-native';

import { TTextProps } from 'components/core/Text/Text.types';

import { TGlassTintColor } from 'constants/glass';
import { TSpacing, TTextVariantKeys, TThemeColorKey } from 'theme/theme.types';
import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

export type TButtonVariants = 'primary' | 'secondary' | 'ghost' | 'error' | 'glass';
export type TButtonSolidVariants = Exclude<TButtonVariants, 'glass'>;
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
  glassTintColor?: TGlassTintColor;
} & PressableProps;

export type TButtonVariantStyle = {
  background: TThemeColorKey;
  text: TThemeColorKey;
};

export type TButtonVariantMap = Record<
  TButtonSolidVariants,
  Record<TButtonStates, TButtonVariantStyle>
>;

export type TButtonSizeProperty = {
  minHeight: number;
  paddingHorizontal: keyof TSpacing;
  borderRadius: number;
  iconSize: number;
  textVariant: TTextVariantKeys;
};

export type TButtonSizeMap = Record<TButtonSize, TButtonSizeProperty>;

export type TButtonGetStyleParams = {
  variant: TButtonSolidVariants;
  pressed: boolean;
  disabled: PressableProps['disabled'];
  loading: boolean;
};

export type TButtonGetTextColorParams = Omit<TButtonGetStyleParams, 'variant'> & {
  variant: TButtonVariants;
  glassTintColor?: TGlassTintColor;
};

export type TButtonContainerProps = TButtonGetTextColorParams & {
  buttonSize: TButtonSizeProperty;
  children: ReactNode;
};
