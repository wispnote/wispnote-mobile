import React, { memo } from 'react';

import Card from 'components/core/Card';
import Text from 'components/core/Text';
import NoteItem from 'components/NoteItem';

import { TNoteListCardProps } from './NoteListCard.types';

function NoteListCard({ notes, emptyTextId, isLoading = false, onNotePress }: TNoteListCardProps) {
  return (
    <Card pb={notes.length > 0 ? 'xs' : 'm'}>
      <Text textId="label.notes" variant="textBodyBold" />
      {notes.length === 0 && !isLoading && (
        <Text textId={emptyTextId} variant="textBodySub" color="textSecondary" mt="xs" />
      )}
      {notes.map(({ note, source }) => (
        <NoteItem key={note.id} note={note} source={source} onPress={onNotePress} />
      ))}
    </Card>
  );
}

export default memo(NoteListCard);
