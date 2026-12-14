import React, { memo } from 'react';
import { Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import getAvatarColorKeyByHash from 'helpers/getAvatarColorKeyByHash';

import {
  NOTE_GROUP_SELECT_ITEM_MIN_HEIGHT,
  NOTE_GROUP_SELECT_ITEM_PRESSED_OPACITY,
  NOTE_GROUP_SELECT_SWATCH_BORDER_RADIUS,
  NOTE_GROUP_SELECT_SWATCH_SIZE,
} from '../NoteGroupSelectModal.constants';
import { TNoteGroupSelectItemProps } from '../NoteGroupSelectModal.types';

function NoteGroupSelectItem({ noteGroup, onPress }: TNoteGroupSelectItemProps) {
  const { t } = useTranslation();

  function handlePress() {
    onPress(noteGroup);
  }

  return (
    <Pressable accessibilityRole="button" onPress={handlePress} testID="noteGroupSelectItem">
      {({ pressed }) => (
        <Box
          flexDirection="row"
          alignItems="center"
          gap="sm"
          minHeight={NOTE_GROUP_SELECT_ITEM_MIN_HEIGHT}
          py="sm"
          opacity={pressed ? NOTE_GROUP_SELECT_ITEM_PRESSED_OPACITY : 1}>
          <Box
            width={NOTE_GROUP_SELECT_SWATCH_SIZE}
            height={NOTE_GROUP_SELECT_SWATCH_SIZE}
            borderRadius={NOTE_GROUP_SELECT_SWATCH_BORDER_RADIUS}
            backgroundColor={getAvatarColorKeyByHash(noteGroup.title)}
          />
          <Box flex={1}>
            <Text variant="textBodyBold" numberOfLines={1}>
              {noteGroup.title}
            </Text>
            <Text variant="textBodySub" color="textSecondary">
              {t('label.noteCount', { count: noteGroup.noteCount })}
            </Text>
          </Box>
        </Box>
      )}
    </Pressable>
  );
}

export default memo(NoteGroupSelectItem);
