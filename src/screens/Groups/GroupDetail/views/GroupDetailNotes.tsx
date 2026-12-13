import React from 'react';

import Card from 'components/core/Card';
import Text from 'components/core/Text';
import NoteItem from 'components/NoteItem';

import { TGroupDetailNotesProps } from '../GroupDetail.types';

function GroupDetailNotes({ notes }: TGroupDetailNotesProps) {
  return (
    <Card pb={notes.length > 0 ? 'xs' : 'm'}>
      <Text textId="label.notes" variant="textBodyBold" />
      {notes.length === 0 && (
        <Text
          textId="screens.groupDetail.notes.empty"
          variant="textBodySub"
          color="textSecondary"
          mt="xs"
        />
      )}
      {notes.map(({ note, source }) => (
        <NoteItem key={note.id} note={note} source={source} />
      ))}
    </Card>
  );
}

export default GroupDetailNotes;
