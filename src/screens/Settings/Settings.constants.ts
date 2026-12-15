import { TSegmentedControlOption } from 'components/core/SegmentedControl/SegmentedControl.types';

import { PRIVACY_POLICY_URL, TERMS_URL } from 'constants/webUrls';
import Palette from 'enums/Palette';
import Theme, { getLabelIdByTheme } from 'enums/Theme';

import { TSettingsLink } from './Settings.types';

export const PALETTE_OPTIONS: Palette[] = [Palette.GRAPHITE, Palette.LINEN, Palette.INK];

export const THEME_OPTIONS: TSegmentedControlOption<Theme>[] = [
  Theme.SYSTEM,
  Theme.LIGHT,
  Theme.DARK,
].map((theme) => ({ value: theme, labelId: getLabelIdByTheme(theme) }));

export const LEGAL_LINKS: TSettingsLink[] = [
  { labelId: 'label.privacyPolicy', url: PRIVACY_POLICY_URL },
  { labelId: 'label.termsOfUse', url: TERMS_URL },
];

export const SETTINGS_ROW_CHEVRON_SIZE = 20;
export const SETTINGS_ROW_MIN_HEIGHT = 52;
export const SETTINGS_ROW_PRESSED_OPACITY = 0.7;

export const PALETTE_SWATCH_WIDTH = 40;
export const PALETTE_SWATCH_HEIGHT = 24;
export const PALETTE_SWATCH_BORDER_RADIUS = 4;
export const PALETTE_CHECK_ICON_SIZE = 20;
