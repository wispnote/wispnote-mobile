import { TThemeColorKey } from 'theme/theme.types';

export const GLASS_TINT_CONTENT_COLOR = {
  buttonPrimary: 'textInverted',
  accent: 'textOnColor',
  statusErrorPrimary: 'textInverted',
} as const satisfies Partial<Record<TThemeColorKey, TThemeColorKey>>;

export type TGlassTintColor = keyof typeof GLASS_TINT_CONTENT_COLOR;
