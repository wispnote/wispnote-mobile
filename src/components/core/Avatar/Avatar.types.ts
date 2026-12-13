import { FC } from 'react';

import { TThemeColorKey } from 'theme/theme.types';
import { TIconProps } from 'types/icon';

export type TAvatarSize = 'small' | 'smallMedium' | 'medium';

export type TAvatarProps = {
  label?: string;
  labelColor?: TThemeColorKey;
  icon?: FC<TIconProps>;
  iconColor?: TThemeColorKey;
  size?: TAvatarSize;
  backgroundColor?: TThemeColorKey;
  borderColor?: TThemeColorKey;
};

export type TAvatarSizeProperty = {
  size: number;
  iconSize: number;
  borderRadius: number;
};
