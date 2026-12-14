import React from 'react';

import ListErrorContent from 'components/ListErrorContent';
import ListLoadingContent from 'components/ListLoadingContent';

import { TNavigationProps } from 'screens/AppNavigation.types';

import { useNoteDetailData } from './NoteDetail.hooks';
import NoteDetailContent from './views/NoteDetailContent';

function NoteDetail({ route: { params } }: TNavigationProps<'NoteDetail'>) {
  const { note, source, isLoading, isError, refetch } = useNoteDetailData(params);

  if (isLoading) {
    return <ListLoadingContent />;
  }

  if (isError || !note) {
    return (
      <ListErrorContent buttonProps={{ labelId: 'button.tryAgain', onPress: () => refetch() }} />
    );
  }

  return <NoteDetailContent note={note} source={source} />;
}

export default NoteDetail;
