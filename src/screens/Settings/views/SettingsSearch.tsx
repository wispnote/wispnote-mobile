import React from 'react';

import Box from 'components/core/Box';
import SwitchButton from 'components/core/SwitchButton';
import Text from 'components/core/Text';

import { SETTINGS_ROW_MIN_HEIGHT } from '../Settings.constants';
import { TSettingsSearchProps } from '../Settings.types';
import SettingsSection from './SettingsSection';

function SettingsSearch({ isEnabled, isDisabled, onChange }: TSettingsSearchProps) {
  return (
    <SettingsSection titleId="label.search">
      <Box
        flexDirection="row"
        alignItems="center"
        gap="sm"
        minHeight={SETTINGS_ROW_MIN_HEIGHT}
        px="m"
        py="sm">
        <Box flex={1} gap="xxs">
          <Text textId="screens.settings.semanticSearch.title" variant="textBodyBold" />
          <Text
            textId="screens.settings.semanticSearch.description"
            variant="textBodySub"
            color="textSecondary"
          />
        </Box>
        <SwitchButton
          value={isEnabled}
          disabled={isDisabled}
          onValueChange={onChange}
          testID="semanticSearchSwitch"
        />
      </Box>
    </SettingsSection>
  );
}

export default SettingsSearch;
