import { GLASS_TINT_CONTENT_COLOR } from 'constants/glass';
import { TThemeColorKey } from 'theme/theme.types';

import { BUTTON_SIZE_MAP, BUTTON_VARIANT_MAP } from './Button.constants';
import {
  TButtonGetStyleParams,
  TButtonGetTextColorParams,
  TButtonSize,
  TButtonSizeProperty,
  TButtonVariantStyle,
} from './Button.types';

export function getButtonSize(size: TButtonSize): TButtonSizeProperty {
  return BUTTON_SIZE_MAP[size];
}

export function getButtonStyle({
  variant,
  pressed,
  disabled,
  loading,
}: TButtonGetStyleParams): TButtonVariantStyle {
  if (disabled || loading) {
    return BUTTON_VARIANT_MAP[variant].disabled;
  }

  return pressed ? BUTTON_VARIANT_MAP[variant].onTap : BUTTON_VARIANT_MAP[variant].default;
}

export function getButtonTextColor({
  variant,
  pressed,
  disabled,
  loading,
  glassTintColor,
}: TButtonGetTextColorParams): TThemeColorKey {
  if (variant === 'glass') {
    return glassTintColor ? GLASS_TINT_CONTENT_COLOR[glassTintColor] : 'textPrimary';
  }

  return getButtonStyle({ variant, pressed, disabled, loading }).text;
}
