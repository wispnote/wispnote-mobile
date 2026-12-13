import React from 'react';
import { ListRenderItemInfo } from '@shopify/flash-list';

import FlashList from 'components/FlashList';
import ListErrorContent from 'components/ListErrorContent';
import ListLoadingContent from 'components/ListLoadingContent';
import NoteGroupCard from 'components/NoteGroupCard';

import { useNoteGroups } from 'api/noteGroups';
import { TNoteGroup } from 'api/noteGroups/noteGroups.types';
import useTabHeaderOptions from 'hooks/useTabHeaderOptions';
import { TNavigationProps } from 'screens/AppNavigation.types';

import useGroupsHeader from './Groups.hooks';
import GroupsEmpty from './views/GroupsEmpty';

function Groups({ navigation }: TNavigationProps<'Groups'>) {
  const { data: noteGroups, isLoading, isError, refetch } = useNoteGroups();

  useTabHeaderOptions();
  useGroupsHeader();

  function handleNoteGroupPress(noteGroup: TNoteGroup) {
    navigation.navigate('GroupDetail', { noteGroupId: noteGroup.id });
  }

  function renderNoteGroup({ item }: ListRenderItemInfo<TNoteGroup>) {
    return <NoteGroupCard noteGroup={item} onPress={handleNoteGroupPress} />;
  }

  if (isLoading) {
    return <ListLoadingContent />;
  }

  if (isError) {
    return (
      <ListErrorContent buttonProps={{ labelId: 'button.tryAgain', onPress: () => refetch() }} />
    );
  }

  if (noteGroups.length === 0) {
    return <GroupsEmpty />;
  }

  return (
    <FlashList
      data={noteGroups}
      keyExtractor={(noteGroup) => noteGroup.id}
      renderItem={renderNoteGroup}
      testID="groupsList"
    />
  );
}

export default Groups;
