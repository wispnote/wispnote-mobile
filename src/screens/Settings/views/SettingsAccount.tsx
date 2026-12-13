import React from 'react';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { User01Icon } from 'components/Icons';

import { SETTINGS_ROW_MIN_HEIGHT } from '../Settings.constants';
import { TSettingsAccountProps } from '../Settings.types';
import SettingsSection from './SettingsSection';

function SettingsAccount({ email }: TSettingsAccountProps) {
  return (
    <SettingsSection titleId="label.account">
      <Box
        flexDirection="row"
        alignItems="center"
        gap="sm"
        minHeight={SETTINGS_ROW_MIN_HEIGHT}
        px="m"
        py="sm">
        <Avatar
          size="small"
          icon={email ? undefined : User01Icon}
          iconColor="textSecondary"
          label={email?.charAt(0).toUpperCase()}
          labelColor="textSecondary"
          backgroundColor="backgroundSecondaryActive"
          borderColor="transparent"
        />
        <Box flex={1}>
          <Text variant="textBodyBold" numberOfLines={1}>
            {email}
          </Text>
        </Box>
      </Box>
    </SettingsSection>
  );
}

export default SettingsAccount;
