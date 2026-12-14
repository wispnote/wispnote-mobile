import React from 'react';
import { Pressable } from 'react-native';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { ChevronRightIcon, ZapIcon } from 'components/Icons';

import {
  AUTOMATION_ROW_CHEVRON_SIZE,
  AUTOMATION_ROW_MIN_HEIGHT,
  AUTOMATION_ROW_PRESSED_OPACITY,
} from '../GroupDetail.constants';
import { TGroupDetailAutomationEmptyProps } from '../GroupDetail.types';

function GroupDetailAutomationEmpty({ onPress }: TGroupDetailAutomationEmptyProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} testID="groupAutomationAddRow">
      {({ pressed }) => (
        <Box
          flexDirection="row"
          alignItems="center"
          gap="sm"
          minHeight={AUTOMATION_ROW_MIN_HEIGHT}
          py="sm"
          opacity={pressed ? AUTOMATION_ROW_PRESSED_OPACITY : 1}>
          <Avatar
            size="small"
            icon={ZapIcon}
            iconColor="textSecondary"
            backgroundColor="backgroundSecondary"
            borderColor="transparent"
          />
          <Box flex={1}>
            <Text textId="screens.groupDetail.automation.add.title" variant="textBodyBold" />
            <Text
              textId="screens.groupDetail.automation.add.description"
              variant="textBodySub"
              color="textSecondary"
            />
          </Box>
          <ChevronRightIcon
            width={AUTOMATION_ROW_CHEVRON_SIZE}
            height={AUTOMATION_ROW_CHEVRON_SIZE}
            iconColor="textTertiary"
          />
        </Box>
      )}
    </Pressable>
  );
}

export default GroupDetailAutomationEmpty;
