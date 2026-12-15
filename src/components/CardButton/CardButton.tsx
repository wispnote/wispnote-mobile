import React, { memo } from 'react';
import { Pressable } from 'react-native';

import Card from 'components/core/Card';
import Text from 'components/core/Text';

import { CARD_BUTTON_MIN_HEIGHT, CARD_BUTTON_PRESSED_OPACITY } from './CardButton.constants';
import { TCardButtonProps } from './CardButton.types';

function CardButton({
  labelId,
  labelColor = 'textPrimary',
  onPress,
  disabled = false,
  testID,
}: TCardButtonProps) {
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} testID={testID}>
      {({ pressed }) => (
        <Card
          p="none"
          minHeight={CARD_BUTTON_MIN_HEIGHT}
          alignItems="center"
          justifyContent="center"
          opacity={pressed || disabled ? CARD_BUTTON_PRESSED_OPACITY : 1}>
          <Text textId={labelId} variant="textBodyBold" color={labelColor} />
        </Card>
      )}
    </Pressable>
  );
}

export default memo(CardButton);
