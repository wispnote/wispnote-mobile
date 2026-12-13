import React from 'react';

import { PALETTE_OPTIONS } from '../Settings.constants';
import { TSettingsPalettesProps } from '../Settings.types';
import SettingsPaletteItem from './SettingsPaletteItem';
import SettingsSection from './SettingsSection';

function SettingsPalettes({ selectedPalette, onSelect }: TSettingsPalettesProps) {
  return (
    <SettingsSection titleId="label.palette">
      {PALETTE_OPTIONS.map((palette, index) => (
        <SettingsPaletteItem
          key={palette}
          palette={palette}
          isSelected={palette === selectedPalette}
          hasDivider={index < PALETTE_OPTIONS.length - 1}
          onPress={onSelect}
        />
      ))}
    </SettingsSection>
  );
}

export default SettingsPalettes;
