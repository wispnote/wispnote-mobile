import React, { memo } from 'react';
import { Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { getIconBySourceKind } from 'enums/SourceKind';
import formatNoteDate from 'helpers/formatNoteDate';

import { NOTE_ITEM_MIN_HEIGHT, NOTE_ITEM_PRESSED_OPACITY } from './NoteItem.constants';
import { getNoteItemDescription, getNoteItemTitle } from './NoteItem.helpers';
import { TNoteItemProps } from './NoteItem.types';

function NoteItem({ note, source, dateStyle, onPress }: TNoteItemProps) {
  const { t } = useTranslation();
  const description = getNoteItemDescription({ note, source });

  function handlePress() {
    onPress?.(note);
  }

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={handlePress}
      testID="noteItem">
      {({ pressed }) => (
        <Box
          flexDirection="row"
          alignItems="center"
          gap="sm"
          minHeight={NOTE_ITEM_MIN_HEIGHT}
          py="sm"
          opacity={pressed ? NOTE_ITEM_PRESSED_OPACITY : 1}>
          <Avatar
            size="small"
            icon={getIconBySourceKind(source?.kind)}
            iconColor="textSecondary"
            backgroundColor="backgroundSecondary"
            borderColor="transparent"
          />
          <Box flex={1}>
            <Text variant="textBodyBold" numberOfLines={1}>
              {getNoteItemTitle({ note, source })}
            </Text>
            {description && (
              <Text variant="textBodySub" color="textSecondary" numberOfLines={1}>
                {description}
              </Text>
            )}
          </Box>
          <Text variant="textBodySmall" color="textTertiary">
            {formatNoteDate({ isoDate: note.createdAt, t, style: dateStyle })}
          </Text>
        </Box>
      )}
    </Pressable>
  );
}

export default memo(NoteItem);
