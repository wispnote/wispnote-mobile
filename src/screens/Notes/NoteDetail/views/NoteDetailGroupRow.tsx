import React from 'react';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';

import getAvatarColorKeyByHash from 'helpers/getAvatarColorKeyByHash';

import { GROUP_SWATCH_BORDER_RADIUS, GROUP_SWATCH_SIZE } from '../NoteDetail.constants';
import { TNoteDetailGroupRowProps } from '../NoteDetail.types';
import NoteDetailRowBase from './NoteDetailRowBase';

function NoteDetailGroupRow({ item: { noteGroup, noteCount }, onPress }: TNoteDetailGroupRowProps) {
  const { t } = useTranslation();

  function handlePress() {
    onPress(noteGroup);
  }

  return (
    <NoteDetailRowBase
      left={
        <Box
          width={GROUP_SWATCH_SIZE}
          height={GROUP_SWATCH_SIZE}
          borderRadius={GROUP_SWATCH_BORDER_RADIUS}
          backgroundColor={getAvatarColorKeyByHash(noteGroup.title)}
        />
      }
      title={noteGroup.title}
      subtitle={
        noteCount === undefined
          ? t('screens.noteDetail.group')
          : t('screens.noteDetail.groupNoteCount', { count: noteCount })
      }
      showChevron
      onPress={handlePress}
      testID="noteDetailGroupRow"
    />
  );
}

export default NoteDetailGroupRow;
