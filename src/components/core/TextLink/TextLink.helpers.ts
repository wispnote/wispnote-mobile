import { TThemeColorKey } from 'theme/theme.types';

import {
  TEXT_LINK_PRESSED_OPACITY,
  TEXT_LINK_SIZE_MAP,
  TEXT_LINK_VARIANT_MAP,
} from './TextLink.constants';
import {
  TTextLinkGetOpacityParams,
  TTextLinkSize,
  TTextLinkSizeProperty,
  TTextLinkVariants,
} from './TextLink.types';

export function getTextLinkColor(variant: TTextLinkVariants): TThemeColorKey {
  return TEXT_LINK_VARIANT_MAP[variant];
}

export function getTextLinkSize(size: TTextLinkSize): TTextLinkSizeProperty {
  return TEXT_LINK_SIZE_MAP[size];
}

export function getTextLinkOpacity({
  pressed,
  disabled,
  loading,
}: TTextLinkGetOpacityParams): number {
  return pressed || disabled || loading ? TEXT_LINK_PRESSED_OPACITY : 1;
}
