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

export type TSettingsAiProps = {
  isAiProcessingEnabled: boolean;
  isSemanticSearchAvailable: boolean;
  isSemanticSearchEnabled: boolean;
  isUpdating: boolean;
  onAiProcessingChange: (isEnabled: boolean) => void;
  onSemanticSearchChange: (isEnabled: boolean) => void;
};

export type TSettingsSwitchRowProps = {
  titleId: TI18nId;
  descriptionId: TI18nId;
  value: boolean;
  disabled: boolean;
  hasDivider?: boolean;
  onChange: (value: boolean) => void;
  testID?: string;
};

export type TSettingsLink = {
  labelId: TI18nId;
  url: string;
};

export type TSettingsLinkRowProps = TSettingsLink & {
  hasDivider: boolean;
};
