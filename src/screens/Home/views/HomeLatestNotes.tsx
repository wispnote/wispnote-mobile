import React from 'react';

import Card from 'components/core/Card';
import NoteItem from 'components/NoteItem';

import { THomeLatestNotesProps } from '../Home.types';
import HomeSectionTitle from './HomeSectionTitle';

function HomeLatestNotes({ latestNotes, onSeeAllPress, onNotePress }: THomeLatestNotesProps) {
  return (
    <Card pb="xs">
      <HomeSectionTitle
        titleId="label.latestNotes"
        onPress={onSeeAllPress}
        testID="homeLatestNotesTitle"
      />
      {latestNotes.map(({ note, source }) => (
        <NoteItem key={note.id} note={note} source={source} onPress={onNotePress} />
      ))}
    </Card>
  );
}

export default HomeLatestNotes;
