import { TThemeColorKey } from 'theme/theme.types';

export type TIconProps = {
  width?: number;
  height?: number;
  iconColor?: TThemeColorKey;
  strokeWidth?: number;
};

export type TBrandIconProps = Omit<TIconProps, 'iconColor'>;
