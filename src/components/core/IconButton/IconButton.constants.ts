import {
  TIconButtonSize,
  TIconButtonSizeProperty,
  TIconButtonVariants,
  TIconButtonVariantStyle,
} from './IconButton.types';

export const ICON_BUTTON_DISABLED_OPACITY = 0.4;
export const ICON_BUTTON_HIT_SLOP = 8;

export const ICON_BUTTON_SIZE_MAP: Record<TIconButtonSize, TIconButtonSizeProperty> = {
  small: { size: 36, iconSize: 20 },
  medium: { size: 44, iconSize: 22 },
};

export const ICON_BUTTON_VARIANT_MAP: Record<TIconButtonVariants, TIconButtonVariantStyle> = {
  primary: {
    background: 'buttonPrimary',
    backgroundOnTap: 'buttonPrimaryOnTap',
    icon: 'textInverted',
  },
  ghost: {
    background: 'transparent',
    backgroundOnTap: 'buttonGhost',
    icon: 'textPrimary',
  },
};
