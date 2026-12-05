import { FC } from 'react';
import { PressableProps } from 'react-native';

import { TThemeColorKey } from 'theme/theme.types';
import { TIconProps } from 'types/icon';

export type TIconButtonVariants = 'primary' | 'ghost';
export type TIconButtonSize = 'small' | 'medium';

export type TIconButtonProps = {
  icon: FC<TIconProps>;
  variant?: TIconButtonVariants;
  size?: TIconButtonSize;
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
