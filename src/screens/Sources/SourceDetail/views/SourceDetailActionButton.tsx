import React from 'react';
import { Pressable } from 'react-native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { ACTION_BUTTON_SIZE, ACTION_PRESSED_OPACITY } from '../SourceDetail.constants';
import { TSourceDetailActionButtonProps } from '../SourceDetail.types';

function SourceDetailActionButton({
  icon: Icon,
  labelId,
  onPress,
  testID,
}: TSourceDetailActionButtonProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} testID={testID}>
      {({ pressed }) => (
        <Box alignItems="center" gap="s" opacity={pressed ? ACTION_PRESSED_OPACITY : 1}>
          <Box
            width={ACTION_BUTTON_SIZE}
            height={ACTION_BUTTON_SIZE}
            borderRadius={ACTION_BUTTON_SIZE / 2}
            alignItems="center"
            justifyContent="center"
            backgroundColor="backgroundTertiary">
            <Icon iconColor="accent" />
          </Box>
          <Text textId={labelId} variant="textBodySub" />
        </Box>
      )}
    </Pressable>
  );
}

export default SourceDetailActionButton;
