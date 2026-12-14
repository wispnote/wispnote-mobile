import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import NoteGroupAutomationChip from 'components/NoteGroupAutomationChip';
import NoteGroupCardBase from 'components/NoteGroupCardBase';

import {
  NOTE_GROUP_CARD_COMPACT_HEIGHT,
  NOTE_GROUP_CARD_COMPACT_WIDTH,
} from './NoteGroupCardCompact.constants';
import { TNoteGroupCardCompactProps } from './NoteGroupCardCompact.types';

function NoteGroupCardCompact({
  noteGroup,
  hasOpenAutomation = false,
  onPress,
}: TNoteGroupCardCompactProps) {
  const { t } = useTranslation();

  return (
    <NoteGroupCardBase
      noteGroup={noteGroup}
      onPress={onPress}
      width={NOTE_GROUP_CARD_COMPACT_WIDTH}
      height={NOTE_GROUP_CARD_COMPACT_HEIGHT}>
      <Text variant="titleSubsection" color="textOnColor" numberOfLines={2}>
        {noteGroup.title}
      </Text>
      <Box flexDirection="row" alignItems="center" justifyContent="space-between" gap="s">
        <Text variant="textBodySub" color="textOnColor">
          {t('label.noteCount', { count: noteGroup.noteCount })}
        </Text>
        {hasOpenAutomation && <NoteGroupAutomationChip />}
      </Box>
    </NoteGroupCardBase>
  );
}

export default memo(NoteGroupCardCompact);
