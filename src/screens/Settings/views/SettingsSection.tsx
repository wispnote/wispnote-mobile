import React from 'react';

import Box from 'components/core/Box';
import Card from 'components/core/Card';

import { TSettingsSectionProps } from '../Settings.types';
import SettingsSectionTitle from './SettingsSectionTitle';

function SettingsSection({ titleId, children }: TSettingsSectionProps) {
  return (
    <Box gap="s">
      <SettingsSectionTitle titleId={titleId} />
      <Card p="none" overflow="hidden">
        {children}
      </Card>
    </Box>
  );
}

export default SettingsSection;
