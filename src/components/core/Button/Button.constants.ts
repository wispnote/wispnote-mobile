import { TGlassEffectStyle } from 'components/core/GlassView/GlassView.types';

import { TThemeColorKey } from 'theme/theme.types';

import { TButtonSizeMap, TButtonVariantMap } from './Button.types';

export const BUTTON_DISABLED_OPACITY = 0.5;

export const BUTTON_SIZE_MAP: TButtonSizeMap = {
  small: {
    minHeight: 40,
    paddingHorizontal: 'sm',
    borderRadius: 20,
    iconSize: 18,
    textVariant: 'textBodySubBold',
  },
  medium: {
    minHeight: 48,
    paddingHorizontal: 'm',
    borderRadius: 24,
    iconSize: 20,
    textVariant: 'textBodyBold',
  },
  large: {
    minHeight: 56,
    paddingHorizontal: 'l',
    borderRadius: 28,
    iconSize: 24,
    textVariant: 'textBodyBold',
  },
};

export const BUTTON_VARIANT_MAP: TButtonVariantMap = {
  primary: {
    default: { background: 'buttonPrimary', text: 'textInverted' },
    onTap: { background: 'buttonPrimaryOnTap', text: 'textInverted' },
    disabled: { background: 'buttonPrimary', text: 'textInverted' },
  },
  secondary: {
    default: { background: 'buttonGhost', text: 'textPrimary' },
    onTap: { background: 'backgroundSecondaryActive', text: 'textPrimary' },
    disabled: { background: 'buttonGhost', text: 'textPrimary' },
  },
  ghost: {
    default: { background: 'transparent', text: 'textPrimary' },
    onTap: { background: 'buttonGhost', text: 'textPrimary' },
    disabled: { background: 'transparent', text: 'textPrimary' },
  },
  error: {
    default: { background: 'statusErrorGhost', text: 'statusErrorPrimary' },
    onTap: { background: 'statusErrorGhost', text: 'statusErrorPrimary' },
    disabled: { background: 'statusErrorGhost', text: 'statusErrorPrimary' },
  },
};

export const BUTTON_GLASS_EFFECT_STYLE: TGlassEffectStyle = 'regular';
export const BUTTON_GLASS_TINT_COLOR: TThemeColorKey = 'buttonGlassForeground';
export const BUTTON_GLASS_FALLBACK_FILL: TThemeColorKey = 'glassFallbackFill';
