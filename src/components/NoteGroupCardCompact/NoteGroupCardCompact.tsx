import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';

import Text from 'components/core/Text';
import NoteGroupCardBase from 'components/NoteGroupCardBase';

import {
  NOTE_GROUP_CARD_COMPACT_HEIGHT,
  NOTE_GROUP_CARD_COMPACT_WIDTH,
} from './NoteGroupCardCompact.constants';
import { TNoteGroupCardCompactProps } from './NoteGroupCardCompact.types';

function NoteGroupCardCompact({ noteGroup, onPress }: TNoteGroupCardCompactProps) {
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
      <Text variant="textBodySub" color="textOnColor">
        {t('label.noteCount', { count: noteGroup.noteCount })}
      </Text>
    </NoteGroupCardBase>
  );
}

export default memo(NoteGroupCardCompact);
