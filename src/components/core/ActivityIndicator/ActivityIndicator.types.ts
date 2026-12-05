import { ActivityIndicatorProps } from 'react-native';

import { TThemeColorKey } from 'theme/theme.types';

export type TActivityIndicatorProps = {
  color?: TThemeColorKey;
} & Omit<ActivityIndicatorProps, 'color'>;
