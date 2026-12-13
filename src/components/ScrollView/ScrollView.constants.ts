import { ScrollViewProps } from 'react-native';

import { TThemeColorKey } from 'theme/theme.types';

export const SCROLL_VIEW_DEFAULT_BACKGROUND: TThemeColorKey = 'transparent';

export const SCROLL_VIEW_DEFAULT_INSET_BEHAVIOR: ScrollViewProps['contentInsetAdjustmentBehavior'] =
  'always';

export const SCROLL_EVENT_THROTTLE = 16;
