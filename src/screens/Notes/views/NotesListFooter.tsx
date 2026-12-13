import React from 'react';

import Box from 'components/core/Box';
import { BOTTOM_SEARCH_BAR_LIST_OFFSET } from 'components/core/BottomSearchBar/BottomSearchBar.constants';
import { MoreLoading } from 'components/FlashList';

import { TNotesListFooterProps } from '../Notes.types';

function NotesListFooter({ moreLoading }: TNotesListFooterProps) {
  return (
    <>
      <MoreLoading moreLoading={moreLoading} />
      <Box height={BOTTOM_SEARCH_BAR_LIST_OFFSET} />
    </>
  );
}

export default NotesListFooter;
