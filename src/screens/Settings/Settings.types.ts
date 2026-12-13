import { ReactNode } from 'react';

import Palette from 'enums/Palette';
import Theme from 'enums/Theme';
import { TI18nId } from 'types/common';

export type TSettingsSectionTitleProps = {
  titleId: TI18nId;
};

export type TSettingsSectionProps = TSettingsSectionTitleProps & {
  children: ReactNode;
};

export type TSettingsAccountProps = {
  email?: string;
};

export type TSettingsPalettesProps = {
  selectedPalette: Palette;
  onSelect: (palette: Palette) => void;
};

export type TSettingsPaletteItemProps = {
  palette: Palette;
  isSelected: boolean;
  hasDivider: boolean;
  onPress: (palette: Palette) => void;
};

export type TSettingsThemeProps = {
  selectedTheme: Theme;
  onSelect: (theme: Theme) => void;
};

export type TSettingsSearchProps = {
  isEnabled: boolean;
  isDisabled: boolean;
  onChange: (isEnabled: boolean) => void;
};
