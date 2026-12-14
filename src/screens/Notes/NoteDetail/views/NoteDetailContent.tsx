import React from 'react';
import { StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import DangerCardButton from 'components/DangerCardButton';
import ScrollView from 'components/ScrollView';

import NoteGroupSelectModal from 'modals/NoteGroupSelectModal';

import { TSource } from 'api/sources/sources.types';
import spacing from 'theme/spacing';

import { useHandleDeleteNote, useHandleNoteGroups, useHandleUserNote } from '../NoteDetail.hooks';
import { TNoteDetailContentProps } from '../NoteDetail.types';
import NoteDetailGroups from './NoteDetailGroups';
import NoteDetailPassage from './NoteDetailPassage';
import NoteDetailUserNote from './NoteDetailUserNote';

function NoteDetailContent({ note, source }: TNoteDetailContentProps) {
  const navigation = useNavigation();
  const { userNote, handleChangeText, saveUserNote } = useHandleUserNote({ note });
  const { handleDeletePressed, isDeleting } = useHandleDeleteNote({ noteId: note.id });
  const { noteGroupSelectModalRef, groupItems, handleAddToGroupPressed, handleGroupPressed } =
    useHandleNoteGroups({ note });

  function handleSourcePress(pressedSource: TSource) {
    navigation.navigate('SourceDetail', { sourceId: pressedSource.id });
  }

  return (
    <>
      <ScrollView
        keyboardAware
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        contentStyle={styles.content}>
        {(!!note.selectedText || !!source) && (
          <NoteDetailPassage note={note} source={source} onSourcePress={handleSourcePress} />
        )}
        <NoteDetailUserNote
          value={userNote}
          onChangeText={handleChangeText}
          onBlur={saveUserNote}
        />
        <NoteDetailGroups
          items={groupItems}
          onGroupPress={handleGroupPressed}
          onAddPress={handleAddToGroupPressed}
        />
        <DangerCardButton
          labelId="button.deleteNote"
          onPress={handleDeletePressed}
          disabled={isDeleting}
          testID="deleteNoteButton"
        />
      </ScrollView>
      <NoteGroupSelectModal ref={noteGroupSelectModalRef} />
    </>
  );
}

export default NoteDetailContent;

const styles = StyleSheet.create({
  content: {
    gap: spacing.l,
    paddingBottom: spacing.l,
  },
});
