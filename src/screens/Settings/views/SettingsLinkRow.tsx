import React from 'react';
import { Linking, Pressable, StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { ChevronRightIcon } from 'components/Icons';

import { NOOP } from 'constants/noop';

import {
  SETTINGS_ROW_CHEVRON_SIZE,
  SETTINGS_ROW_MIN_HEIGHT,
  SETTINGS_ROW_PRESSED_OPACITY,
} from '../Settings.constants';
import { TSettingsLinkRowProps } from '../Settings.types';

function SettingsLinkRow({ labelId, url, hasDivider }: TSettingsLinkRowProps) {
  function handlePress() {
    Linking.openURL(url).catch(NOOP);
  }

  return (
    <Pressable accessibilityRole="link" onPress={handlePress} testID={`settingsLink-${labelId}`}>
      {({ pressed }) => (
        <Box
          flexDirection="row"
          alignItems="center"
          gap="sm"
          minHeight={SETTINGS_ROW_MIN_HEIGHT}
          px="m"
          borderBottomWidth={hasDivider ? StyleSheet.hairlineWidth : 0}
          borderColor="borderDivider"
          opacity={pressed ? SETTINGS_ROW_PRESSED_OPACITY : 1}>
          <Box flex={1}>
            <Text textId={labelId} />
          </Box>
          <ChevronRightIcon
            width={SETTINGS_ROW_CHEVRON_SIZE}
            height={SETTINGS_ROW_CHEVRON_SIZE}
            iconColor="textTertiary"
          />
        </Box>
      )}
    </Pressable>
  );
}

export default SettingsLinkRow;
