import { GLASS_TINT_CONTENT_COLOR } from 'constants/glass';
import { TThemeColorKey } from 'theme/theme.types';

import { ICON_BUTTON_SIZE_MAP, ICON_BUTTON_VARIANT_MAP } from './IconButton.constants';
import {
  TIconButtonGetContentColorParams,
  TIconButtonSize,
  TIconButtonSizeProperty,
} from './IconButton.types';

export function getIconButtonSize(size: TIconButtonSize): TIconButtonSizeProperty {
  return ICON_BUTTON_SIZE_MAP[size];
}

export function getIconButtonContentColor({
  variant,
  glassTintColor,
}: TIconButtonGetContentColorParams): TThemeColorKey {
  if (variant === 'glass') {
    return glassTintColor ? GLASS_TINT_CONTENT_COLOR[glassTintColor] : 'textPrimary';
  }

  return ICON_BUTTON_VARIANT_MAP[variant].icon;
}
