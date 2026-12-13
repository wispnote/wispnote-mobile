import { ScrollViewProps } from 'react-native';

import { TThemeColorKey } from 'theme/theme.types';

export const FLASH_LIST_DEFAULT_BACKGROUND: TThemeColorKey = 'transparent';

export const FLASH_LIST_DEFAULT_INSET_BEHAVIOR: ScrollViewProps['contentInsetAdjustmentBehavior'] =
  'always';

export const FLASH_LIST_SCROLL_EVENT_THROTTLE = 16;

export const FLASH_LIST_ITEM_GAP = 12;

export const FLASH_LIST_SECTION_KEY = 'flash-list-section';
