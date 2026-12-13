import React, { useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import { WispLogoIcon } from 'components/Icons';

import getAvatarColorKeyByHash from 'helpers/getAvatarColorKeyByHash';

import {
  NOTE_GROUP_CARD_BORDER_RADIUS,
  NOTE_GROUP_CARD_MARK_OPACITY,
  NOTE_GROUP_CARD_MARK_SIZE,
  NOTE_GROUP_CARD_MARK_STROKE_WIDTH,
  NOTE_GROUP_CARD_PRESSED_OPACITY,
} from './NoteGroupCardBase.constants';
import { TNoteGroupCardBaseProps, TNoteGroupCardSize } from './NoteGroupCardBase.types';
import NoteGroupCardBackground from './views/NoteGroupCardBackground';

function NoteGroupCardBase({ noteGroup, onPress, children, ...rest }: TNoteGroupCardBaseProps) {
  const [size, setSize] = useState<TNoteGroupCardSize>();

  function handleLayout({ nativeEvent: { layout } }: LayoutChangeEvent) {
    setSize({ width: layout.width, height: layout.height });
  }

  function handlePress() {
    onPress?.(noteGroup);
  }

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={handlePress}
      testID="noteGroupCard">
      {({ pressed }) => (
        <Box
          p="m"
          justifyContent="space-between"
          overflow="hidden"
          borderRadius={NOTE_GROUP_CARD_BORDER_RADIUS}
          backgroundColor={getAvatarColorKeyByHash(noteGroup.title)}
          opacity={pressed ? NOTE_GROUP_CARD_PRESSED_OPACITY : 1}
          onLayout={handleLayout}
          {...rest}>
          {size && <NoteGroupCardBackground noteGroupId={noteGroup.id} size={size} />}
          <Box style={styles.mark} opacity={NOTE_GROUP_CARD_MARK_OPACITY}>
            <WispLogoIcon
              width={NOTE_GROUP_CARD_MARK_SIZE}
              height={NOTE_GROUP_CARD_MARK_SIZE}
              iconColor="textOnColor"
              strokeWidth={NOTE_GROUP_CARD_MARK_STROKE_WIDTH}
            />
          </Box>
          {children}
        </Box>
      )}
    </Pressable>
  );
}

export default NoteGroupCardBase;

const styles = StyleSheet.create({
  mark: {
    position: 'absolute',
    right: -24,
    bottom: -36,
  },
});
