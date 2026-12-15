import React from 'react';
import { ListRenderItemInfo } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import { useBottomTabBarHeight } from 'react-native-bottom-tabs';

import BottomSearchBar from 'components/core/BottomSearchBar';
import FlashList, { ListItemCard } from 'components/FlashList';
import { isFirstItem, isLastItem, isSection } from 'components/FlashList/FlashList.helpers';
import { SparklesIcon } from 'components/Icons';
import ListErrorContent from 'components/ListErrorContent';
import ListSectionHeader from 'components/ListSectionHeader';
import NoteItem from 'components/NoteItem';

import { TNote } from 'api/notes/notes.types';
import { IS_IOS } from 'constants/platform';
import useSemanticSearchSetting from 'hooks/useSemanticSearchSetting';
import useTabHeaderOptions from 'hooks/useTabHeaderOptions';
import { TNavigationProps } from 'screens/AppNavigation.types';

import { END_REACHED_THRESHOLD } from './Notes.constants';
import { useNotesList, useNotesSearch } from './Notes.hooks';
import { TNotesListItem } from './Notes.types';
import NotesListEmpty from './views/NotesListEmpty';
import NotesListFooter from './views/NotesListFooter';

function Notes({ navigation }: TNavigationProps<'Notes'>) {
  const { t } = useTranslation();
  const tabBarHeight = useBottomTabBarHeight();
  const { search, setSearchText, clearSearch } = useNotesSearch();
  const {
    isSemanticSearchAvailable,
    isSemanticSearchAllowed,
    isSemanticSearchEnabled,
    isUpdating,
    handleSemanticSearchChange,
  } = useSemanticSearchSetting();
  const isSemanticVisible = isSemanticSearchAvailable && isSemanticSearchAllowed;
  const isSemantic = isSemanticVisible && isSemanticSearchEnabled;
  const { listItems, isLoading, isError, refetch, moreLoading, handleEndReached } = useNotesList({
    search,
    isSemantic,
  });

  useTabHeaderOptions();

  function handleSemanticSearchToggle() {
    handleSemanticSearchChange(!isSemanticSearchEnabled);
  }

  function handleNotePress(note: TNote) {
    navigation.navigate('NoteDetail', { noteId: note.id });
  }

  function getItemKey(item: TNotesListItem) {
    return isSection(item) ? item.labelId : item.note.id;
  }

  function renderItem({ item, index }: ListRenderItemInfo<TNotesListItem>) {
    if (isSection(item)) {
      return (
        <ListSectionHeader
          labelId={item.labelId}
          countLabel={
            item.count === undefined ? undefined : t('label.noteCount', { count: item.count })
          }
          isFirst={index === 0}
        />
      );
    }

    return (
      <ListItemCard
        isFirstItem={isFirstItem(listItems, index)}
        isLastItem={isLastItem(listItems, index)}>
        <NoteItem
          note={item.note}
          source={item.source}
          dateStyle={isSemantic && search ? 'relative' : 'time'}
          onPress={handleNotePress}
        />
      </ListItemCard>
    );
  }

  if (isError && !search) {
    return (
      <ListErrorContent buttonProps={{ labelId: 'button.tryAgain', onPress: () => refetch() }} />
    );
  }

  return (
    <>
      <FlashList
        data={listItems}
        keyExtractor={getItemKey}
        renderItem={renderItem}
        ItemSeparatorComponent={null}
        ListEmptyComponent={
          <NotesListEmpty isLoading={isLoading} isError={isError} isSearching={!!search} />
        }
        ListFooterComponent={<NotesListFooter moreLoading={moreLoading} />}
        onEndReached={handleEndReached}
        onEndReachedThreshold={END_REACHED_THRESHOLD}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        testID="notesList"
      />
      <BottomSearchBar
        placeholderId="placeholder.searchNotes"
        onSearch={setSearchText}
        onClear={clearSearch}
        bottomOffset={IS_IOS ? tabBarHeight : 0}
        keyboardOffset={tabBarHeight}
        leftButton={
          isSemanticVisible
            ? {
                icon: SparklesIcon,
                onPress: handleSemanticSearchToggle,
                isActive: isSemanticSearchEnabled,
                disabled: isUpdating,
                accessibilityLabelId: 'screens.settings.semanticSearch.title',
              }
            : undefined
        }
      />
    </>
  );
}

export default Notes;
