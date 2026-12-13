import React from 'react';

import Box from 'components/core/Box';
import SegmentedControl from 'components/core/SegmentedControl';

import { THEME_OPTIONS } from '../Settings.constants';
import { TSettingsThemeProps } from '../Settings.types';
import SettingsSectionTitle from './SettingsSectionTitle';

function SettingsTheme({ selectedTheme, onSelect }: TSettingsThemeProps) {
  return (
    <Box gap="s">
      <SettingsSectionTitle titleId="label.theme" />
      <SegmentedControl options={THEME_OPTIONS} value={selectedTheme} onChange={onSelect} />
    </Box>
  );
}

export default SettingsTheme;
