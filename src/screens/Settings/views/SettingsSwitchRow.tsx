import React from 'react';
import { StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import SwitchButton from 'components/core/SwitchButton';
import Text from 'components/core/Text';

import { SETTINGS_ROW_MIN_HEIGHT } from '../Settings.constants';
import { TSettingsSwitchRowProps } from '../Settings.types';

function SettingsSwitchRow({
  titleId,
  descriptionId,
  value,
  disabled,
  hasDivider = false,
  onChange,
  testID,
}: TSettingsSwitchRowProps) {
  return (
    <Box
      flexDirection="row"
      alignItems="center"
      gap="sm"
      minHeight={SETTINGS_ROW_MIN_HEIGHT}
      px="m"
      py="sm"
      borderBottomWidth={hasDivider ? StyleSheet.hairlineWidth : 0}
      borderColor="borderDivider">
      <Box flex={1} gap="xxs">
        <Text textId={titleId} variant="textBodyBold" />
        <Text textId={descriptionId} variant="textBodySub" color="textSecondary" />
      </Box>
      <SwitchButton value={value} disabled={disabled} onValueChange={onChange} testID={testID} />
    </Box>
  );
}

export default SettingsSwitchRow;
