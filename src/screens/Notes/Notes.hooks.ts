import { useEffect, useState } from 'react';

import { useNotes } from 'api/notes';
import { useSources } from 'api/sources';
import { NOTE_SOURCES_SIZE } from 'constants/notes';
import NoteSearchMode from 'enums/NoteSearchMode';
import getNotesWithSources from 'helpers/getNotesWithSources';

import { NOTES_PAGE_SIZE, SEARCH_DEBOUNCE_MS } from './Notes.constants';
import { getNoteSections } from './Notes.helpers';
import { TUseNotesListParams } from './Notes.types';

export function useNotesSearch() {
  const [searchText, setSearchText] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => setSearch(searchText.trim()), SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timeout);
  }, [searchText]);

  function clearSearch() {
    setSearchText('');
    setSearch('');
  }

  return { search, setSearchText, clearSearch };
}

export function useNotesList({ search, isSemantic }: TUseNotesListParams) {
  const {
    data: notes,
    totalElements,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useNotes({
    options: {
      size: NOTES_PAGE_SIZE,
      ...(search && {
        search,
        searchMode: isSemantic ? NoteSearchMode.SEMANTIC : NoteSearchMode.KEYWORD,
      }),
    },
  });
  const { data: sources } = useSources({ options: { size: NOTE_SOURCES_SIZE } });

  function handleEndReached() {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }

  return {
    listItems: getNoteSections({
      notes: getNotesWithSources(notes, sources),
      totalElements,
      isSemantic: isSemantic && !!search,
    }),
    isLoading,
    isError,
    refetch,
    moreLoading: isFetchingNextPage,
    handleEndReached,
  };
}
