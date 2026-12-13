import React from 'react';
import { Pressable } from 'react-native';

import Card from 'components/core/Card';
import Text from 'components/core/Text';

import { DELETE_BUTTON_MIN_HEIGHT, DELETE_BUTTON_PRESSED_OPACITY } from '../GroupDetail.constants';
import { TGroupDetailDeleteButtonProps } from '../GroupDetail.types';

function GroupDetailDeleteButton({ onPress, disabled }: TGroupDetailDeleteButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      testID="deleteGroupButton">
      {({ pressed }) => (
        <Card
          p="none"
          minHeight={DELETE_BUTTON_MIN_HEIGHT}
          alignItems="center"
          justifyContent="center"
          opacity={pressed || disabled ? DELETE_BUTTON_PRESSED_OPACITY : 1}>
          <Text textId="button.deleteGroup" variant="textBodyBold" color="statusErrorPrimary" />
        </Card>
      )}
    </Pressable>
  );
}

export default GroupDetailDeleteButton;
