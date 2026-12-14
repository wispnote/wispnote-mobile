import React from 'react';
import { StyleSheet } from 'react-native';

import DangerCardButton from 'components/DangerCardButton';
import ListErrorContent from 'components/ListErrorContent';
import ListLoadingContent from 'components/ListLoadingContent';
import NoteGroupCard from 'components/NoteGroupCard';
import NoteListCard from 'components/NoteListCard';
import ScrollView from 'components/ScrollView';

import { TNote } from 'api/notes/notes.types';
import { TNavigationProps } from 'screens/AppNavigation.types';
import spacing from 'theme/spacing';

import { useGroupDetail, useHandleDeleteNoteGroup } from './GroupDetail.hooks';

function GroupDetail({ navigation, route: { params } }: TNavigationProps<'GroupDetail'>) {
  const { noteGroup, notes, isNotesLoading, isLoading, isError, refetch } = useGroupDetail(params);
  const { handleDeletePressed, isDeleting } = useHandleDeleteNoteGroup(params);

  function handleNotePress(note: TNote) {
    navigation.navigate('NoteDetail', { noteId: note.id });
  }

  if (isLoading) {
    return <ListLoadingContent />;
  }

  if (isError || !noteGroup) {
    return (
      <ListErrorContent buttonProps={{ labelId: 'button.tryAgain', onPress: () => refetch() }} />
    );
  }

  return (
    <ScrollView contentStyle={styles.content}>
      <NoteGroupCard noteGroup={noteGroup} />
      <NoteListCard
        notes={notes}
        isLoading={isNotesLoading}
        emptyTextId="screens.groupDetail.notes.empty"
        onNotePress={handleNotePress}
      />
      <DangerCardButton
        labelId="button.deleteGroup"
        onPress={handleDeletePressed}
        disabled={isDeleting}
        testID="deleteGroupButton"
      />
    </ScrollView>
  );
}

export default GroupDetail;

const styles = StyleSheet.create({
  content: {
    gap: spacing.l,
    paddingBottom: spacing.l,
  },
});
