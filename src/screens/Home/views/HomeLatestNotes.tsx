import React from 'react';

import Card from 'components/core/Card';

import { THomeLatestNotesProps } from '../Home.types';
import HomeLatestNoteItem from './HomeLatestNoteItem';
import HomeSectionTitle from './HomeSectionTitle';

function HomeLatestNotes({ latestNotes, onSeeAllPress }: THomeLatestNotesProps) {
  return (
    <Card pb="xs">
      <HomeSectionTitle
        titleId="label.latestNotes"
        onPress={onSeeAllPress}
        testID="homeLatestNotesTitle"
      />
      {latestNotes.map((latestNote) => (
        <HomeLatestNoteItem key={latestNote.note.id} latestNote={latestNote} />
      ))}
    </Card>
  );
}

export default HomeLatestNotes;
