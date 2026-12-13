import React, { memo } from 'react';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { getIconBySourceKind } from 'enums/SourceKind';
import formatNoteDate from 'helpers/formatNoteDate';

import { NOTE_ITEM_MIN_HEIGHT } from './NoteItem.constants';
import { getNoteItemDescription, getNoteItemTitle } from './NoteItem.helpers';
import { TNoteItemProps } from './NoteItem.types';

function NoteItem({ note, source }: TNoteItemProps) {
  const description = getNoteItemDescription({ note, source });

  return (
    <Box
      flexDirection="row"
      alignItems="center"
      gap="sm"
      minHeight={NOTE_ITEM_MIN_HEIGHT}
      py="sm"
      testID="noteItem">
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
        {formatNoteDate(note.createdAt)}
      </Text>
    </Box>
  );
}

export default memo(NoteItem);
