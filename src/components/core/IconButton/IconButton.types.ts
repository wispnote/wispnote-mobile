import { FC, ReactNode } from 'react';
import { PressableProps } from 'react-native';

import { TGlassTintColor } from 'constants/glass';
import { TThemeColorKey } from 'theme/theme.types';
import { TIconProps } from 'types/icon';

export type TIconButtonVariants = 'primary' | 'accent' | 'ghost' | 'glass';
export type TIconButtonSolidVariants = Exclude<TIconButtonVariants, 'glass'>;
export type TIconButtonSize = 'small' | 'medium';

export type TIconButtonProps = {
  icon: FC<TIconProps>;
  variant?: TIconButtonVariants;
  size?: TIconButtonSize;
  glassTintColor?: TGlassTintColor;
} & PressableProps;

export type TIconButtonVariantStyle = {
  background: TThemeColorKey;
  backgroundOnTap: TThemeColorKey;
  icon: TThemeColorKey;
};

export type TIconButtonSizeProperty = {
  size: number;
  iconSize: number;
};

export type TIconButtonGetContentColorParams = {
  variant: TIconButtonVariants;
  glassTintColor?: TGlassTintColor;
};

export type TIconButtonContainerProps = {
  variant: TIconButtonVariants;
  size: TIconButtonSizeProperty;
  pressed: boolean;
  disabled: PressableProps['disabled'];
  glassTintColor?: TGlassTintColor;
  children: ReactNode;
};
