import { BUTTON_SIZE_MAP, BUTTON_VARIANT_MAP } from './Button.constants';
import {
  TButtonGetStyleParams,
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
