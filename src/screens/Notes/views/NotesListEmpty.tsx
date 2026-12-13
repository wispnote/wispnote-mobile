import React from 'react';

import ActivityIndicator from 'components/core/ActivityIndicator';
import Box from 'components/core/Box';
import ListEmptyContent from 'components/ListEmptyContent';

import { TNotesListEmptyProps } from '../Notes.types';

function NotesListEmpty({ isLoading, isError, isSearching }: TNotesListEmptyProps) {
  if (isLoading) {
    return (
      <Box py="xxl" alignItems="center" testID="notesLoading">
        <ActivityIndicator />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box py="xxl">
        <ListEmptyContent
          titleId="errors.processingErrorResult"
          descriptionId="errors.tryAgainLater"
        />
      </Box>
    );
  }

  return (
    <Box py="xxl">
      {isSearching ? (
        <ListEmptyContent
          titleId="screens.notes.searchEmpty.title"
          descriptionId="screens.notes.searchEmpty.description"
        />
      ) : (
        <ListEmptyContent
          titleId="screens.notes.empty.title"
          descriptionId="screens.notes.empty.description"
        />
      )}
    </Box>
  );
}

export default NotesListEmpty;
