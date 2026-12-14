import React from 'react';
import { StyleSheet } from 'react-native';

import ListErrorContent from 'components/ListErrorContent';
import ListLoadingContent from 'components/ListLoadingContent';
import NoteListCard from 'components/NoteListCard';
import ScrollView from 'components/ScrollView';

import { TNote } from 'api/notes/notes.types';
import { TNavigationProps } from 'screens/AppNavigation.types';
import spacing from 'theme/spacing';

import { getSourceInfoRows } from './SourceDetail.helpers';
import { useSourceDetail, useSourceLinkActions } from './SourceDetail.hooks';
import SourceDetailActions from './views/SourceDetailActions';
import SourceDetailHero from './views/SourceDetailHero';
import SourceDetailInfo from './views/SourceDetailInfo';
import SourceDetailStats from './views/SourceDetailStats';

function SourceDetail({ navigation, route: { params } }: TNavigationProps<'SourceDetail'>) {
  const { source, notes, isNotesLoading, isLoading, isError, refetch } = useSourceDetail(params);
  const { hasLink, handleOpenPress, handleCopyPress } = useSourceLinkActions({
    url: source?.url,
  });

  function handleNotePress(note: TNote) {
    navigation.navigate('NoteDetail', { noteId: note.id });
  }

  if (isLoading) {
    return <ListLoadingContent />;
  }

  if (isError || !source) {
    return (
      <ListErrorContent buttonProps={{ labelId: 'button.tryAgain', onPress: () => refetch() }} />
    );
  }

  const infoRows = getSourceInfoRows(source);

  return (
    <ScrollView contentStyle={styles.content}>
      <SourceDetailHero source={source} />
      {hasLink && (
        <SourceDetailActions onOpenPress={handleOpenPress} onCopyPress={handleCopyPress} />
      )}
      <SourceDetailStats source={source} />
      {infoRows.length > 0 && <SourceDetailInfo rows={infoRows} />}
      <NoteListCard
        notes={notes}
        isLoading={isNotesLoading}
        emptyTextId="screens.sourceDetail.notes.empty"
        onNotePress={handleNotePress}
      />
    </ScrollView>
  );
}

export default SourceDetail;

const styles = StyleSheet.create({
  content: {
    gap: spacing.m,
    paddingBottom: spacing.l,
  },
});
