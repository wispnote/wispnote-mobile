import React from 'react';

import ListEmptyContent from 'components/ListEmptyContent';
import ScrollView from 'components/ScrollView';

import useTabHeaderOptions from 'hooks/useTabHeaderOptions';

function Notes() {
  useTabHeaderOptions();

  return (
    <ScrollView>
      <ListEmptyContent
        titleId="screens.notes.empty.title"
        descriptionId="screens.notes.empty.description"
      />
    </ScrollView>
  );
}

export default Notes;
