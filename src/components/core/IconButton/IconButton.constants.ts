import { TGlassEffectStyle } from 'components/core/GlassView/GlassView.types';

import { TThemeColorKey } from 'theme/theme.types';

import {
  TIconButtonSize,
  TIconButtonSizeProperty,
  TIconButtonSolidVariants,
  TIconButtonVariantStyle,
} from './IconButton.types';

export const ICON_BUTTON_DISABLED_OPACITY = 0.4;
export const ICON_BUTTON_HIT_SLOP = 8;

export const ICON_BUTTON_SIZE_MAP: Record<TIconButtonSize, TIconButtonSizeProperty> = {
  small: { size: 36, iconSize: 20 },
  medium: { size: 44, iconSize: 22 },
};

export const ICON_BUTTON_VARIANT_MAP: Record<TIconButtonSolidVariants, TIconButtonVariantStyle> = {
  primary: {
    background: 'buttonPrimary',
    backgroundOnTap: 'buttonPrimaryOnTap',
    icon: 'textInverted',
  },
  accent: {
    background: 'accent',
    backgroundOnTap: 'accent',
    icon: 'textOnColor',
  },
  ghost: {
    background: 'transparent',
    backgroundOnTap: 'buttonGhost',
    icon: 'textPrimary',
  },
};

export const ICON_BUTTON_GLASS_EFFECT_STYLE: TGlassEffectStyle = 'regular';
export const ICON_BUTTON_GLASS_TINT_COLOR: TThemeColorKey = 'buttonGlassForeground';
export const ICON_BUTTON_GLASS_FALLBACK_FILL: TThemeColorKey = 'glassFallbackFill';
