import React from 'react';
import { StyleSheet } from 'react-native';

import DangerCardButton from 'components/DangerCardButton';
import ListErrorContent from 'components/ListErrorContent';
import ListLoadingContent from 'components/ListLoadingContent';
import NoteGroupCard from 'components/NoteGroupCard';
import ScrollView from 'components/ScrollView';

import { TNavigationProps } from 'screens/AppNavigation.types';
import spacing from 'theme/spacing';

import { useGroupDetail, useHandleDeleteNoteGroup } from './GroupDetail.hooks';
import GroupDetailNotes from './views/GroupDetailNotes';

function GroupDetail({ route: { params } }: TNavigationProps<'GroupDetail'>) {
  const { noteGroup, notes, isLoading, isError, refetch } = useGroupDetail(params);
  const { handleDeletePressed, isDeleting } = useHandleDeleteNoteGroup(params);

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
      <GroupDetailNotes notes={notes} />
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
    gap: spacing.m,
    paddingBottom: spacing.l,
  },
});
