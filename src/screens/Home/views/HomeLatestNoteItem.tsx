import React, { memo } from 'react';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { getIconBySourceKind } from 'enums/SourceKind';
import formatNoteDate from 'helpers/formatNoteDate';

import { LATEST_NOTE_MIN_HEIGHT } from '../Home.constants';
import { getLatestNoteDescription, getLatestNoteTitle } from '../Home.helpers';
import { THomeLatestNoteItemProps } from '../Home.types';

function HomeLatestNoteItem({ latestNote }: THomeLatestNoteItemProps) {
  const { note, source } = latestNote;
  const description = getLatestNoteDescription(latestNote);

  return (
    <Box
      flexDirection="row"
      alignItems="center"
      gap="sm"
      minHeight={LATEST_NOTE_MIN_HEIGHT}
      py="sm"
      testID="homeLatestNoteItem">
      <Avatar
        size="small"
        icon={getIconBySourceKind(source?.kind)}
        iconColor="textSecondary"
        backgroundColor="backgroundSecondary"
        borderColor="transparent"
      />
      <Box flex={1}>
        <Text variant="textBodyBold" numberOfLines={1}>
          {getLatestNoteTitle(latestNote)}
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

export default memo(HomeLatestNoteItem);
