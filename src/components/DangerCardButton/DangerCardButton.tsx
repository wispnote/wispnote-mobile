import React, { memo } from 'react';
import { Pressable } from 'react-native';

import Card from 'components/core/Card';
import Text from 'components/core/Text';

import {
  DANGER_CARD_BUTTON_MIN_HEIGHT,
  DANGER_CARD_BUTTON_PRESSED_OPACITY,
} from './DangerCardButton.constants';
import { TDangerCardButtonProps } from './DangerCardButton.types';

function DangerCardButton({ labelId, onPress, disabled = false, testID }: TDangerCardButtonProps) {
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} testID={testID}>
      {({ pressed }) => (
        <Card
          p="none"
          minHeight={DANGER_CARD_BUTTON_MIN_HEIGHT}
          alignItems="center"
          justifyContent="center"
          opacity={pressed || disabled ? DANGER_CARD_BUTTON_PRESSED_OPACITY : 1}>
          <Text textId={labelId} variant="textBodyBold" color="statusErrorPrimary" />
        </Card>
      )}
    </Pressable>
  );
}

export default memo(DangerCardButton);
