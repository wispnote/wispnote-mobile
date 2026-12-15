import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import NoteGroupAutomationChip from 'components/NoteGroupAutomationChip';
import NoteGroupCardBase from 'components/NoteGroupCardBase';

import {
  NOTE_GROUP_CARD_DESCRIPTION_LINES,
  NOTE_GROUP_CARD_DESCRIPTION_OPACITY,
  NOTE_GROUP_CARD_MIN_HEIGHT,
} from './NoteGroupCard.constants';
import { TNoteGroupCardProps } from './NoteGroupCard.types';

function NoteGroupCard({
  noteGroup,
  hasOpenAutomation = false,
  descriptionNumberOfLines = NOTE_GROUP_CARD_DESCRIPTION_LINES,
  onPress,
}: TNoteGroupCardProps) {
  const { t } = useTranslation();

  return (
    <NoteGroupCardBase
      noteGroup={noteGroup}
      onPress={onPress}
      minHeight={NOTE_GROUP_CARD_MIN_HEIGHT}
      gap="sm">
      <Box gap="xs">
        <Text variant="titleSubsection" color="textOnColor" numberOfLines={2}>
          {noteGroup.title}
        </Text>
        {!!noteGroup.description && (
          <Box opacity={NOTE_GROUP_CARD_DESCRIPTION_OPACITY}>
            <Text
              variant="textBodySub"
              color="textOnColor"
              numberOfLines={descriptionNumberOfLines}>
              {noteGroup.description}
            </Text>
          </Box>
        )}
      </Box>
      <Box flexDirection="row" alignItems="center" justifyContent="space-between" gap="s">
        <Text variant="textBodySub" color="textOnColor">
          {t('label.noteCount', { count: noteGroup.noteCount })}
        </Text>
        {hasOpenAutomation && <NoteGroupAutomationChip />}
      </Box>
    </NoteGroupCardBase>
  );
}

export default memo(NoteGroupCard);
