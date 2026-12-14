import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';

import { TNoteGroupSelectModalRef } from 'modals/NoteGroupSelectModal/NoteGroupSelectModal.types';

import { useOpenAutomationGroupIds } from 'api/automations';
import { useAddNoteToGroup, useNoteGroups } from 'api/noteGroups';
import noteGroupKeys from 'api/noteGroups/noteGroups.queries';
import {
  TNoteGroup,
  TNoteGroupMembershipRequestParams,
  TNoteGroupReference,
} from 'api/noteGroups/noteGroups.types';
import { useDeleteNote, useNoteDetail, useUpdateNote } from 'api/notes';
import noteKeys from 'api/notes/notes.queries';
import { useSources } from 'api/sources';
import sourceKeys from 'api/sources/sources.queries';
import { popconfirmRef } from 'App';
import { NOTE_SOURCES_SIZE } from 'constants/notes';
import { useChatContext } from 'context/ChatProvider';
import toaster from 'helpers/toaster';
import useHeaderButtons from 'hooks/useHeaderButtons';
import { TRequestError } from 'types/common';

import { getNoteDetailGroupItems, getSelectableNoteGroups } from './NoteDetail.helpers';
import {
  TUseHandleNoteGroupsParams,
  TUseHandleUserNoteParams,
  TUseNoteDetailParams,
} from './NoteDetail.types';

export function useNoteDetailData({ noteId }: TUseNoteDetailParams) {
  const { data: note, isLoading, isError, refetch } = useNoteDetail({ options: { noteId } });
  const { data: sources } = useSources({ options: { size: NOTE_SOURCES_SIZE } });

  return {
    note,
    source: sources.find((source) => source.id === note?.sourceId),
    isLoading,
    isError,
    refetch,
  };
}

export function useHandleUserNote({ note }: TUseHandleUserNoteParams) {
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const { renderRightButtons } = useHeaderButtons();
  const [userNote, setUserNote] = useState(note.userNote);
  const [hasChanges, setHasChanges] = useState(false);
  const userNoteRef = useRef(note.userNote);
  const savedUserNoteRef = useRef(note.userNote);
  const previousUserNoteRef = useRef(note.userNote);
  const { updateNote } = useUpdateNote({
    onSuccess: handleUpdateSuccess,
    onError: handleUpdateError,
  });

  useEffect(() => saveUserNote, []);

  useLayoutEffect(() => {
    navigation.setOptions(
      renderRightButtons(
        hasChanges
          ? [
              {
                type: 'button',
                labelId: 'button.save',
                variant: 'done',
                onPress: handleSavePressed,
              },
            ]
          : []
      )
    );
  }, [hasChanges]);

  function handleUpdateSuccess() {
    toaster.success({ titleId: 'screens.noteDetail.saved' });
    queryClient.invalidateQueries({ queryKey: noteKeys.detail(note.id) });
    queryClient.invalidateQueries({ queryKey: noteKeys.list() });
  }

  function handleUpdateError(error?: TRequestError) {
    savedUserNoteRef.current = previousUserNoteRef.current;
    setHasChanges(userNoteRef.current.trim() !== savedUserNoteRef.current.trim());
    toaster.error({ titleId: error?.data?.errorMessage ?? 'errors.unexpectedError' });
  }

  function handleChangeText(text: string) {
    userNoteRef.current = text;
    setUserNote(text);
    setHasChanges(text.trim() !== savedUserNoteRef.current.trim());
  }

  function saveUserNote() {
    const nextUserNote = userNoteRef.current.trim();

    if (nextUserNote === savedUserNoteRef.current.trim()) {
      return;
    }

    previousUserNoteRef.current = savedUserNoteRef.current;
    savedUserNoteRef.current = nextUserNote;
    setHasChanges(false);
    updateNote({ noteId: note.id, userNote: nextUserNote });
  }

  function handleSavePressed() {
    Keyboard.dismiss();
    saveUserNote();
  }

  return {
    userNote,
    handleChangeText,
    saveUserNote,
  };
}

export function useHandleDeleteNote({ noteId }: TUseNoteDetailParams) {
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const { chatDispatch } = useChatContext();
  const { deleteNote, isPending: isDeleting } = useDeleteNote({
    onSuccess: handleDeleteSuccess,
    onError: handleDeleteError,
  });

  function handleDeleteSuccess() {
    chatDispatch.removeMessagesByNoteId(noteId);
    queryClient.invalidateQueries({ queryKey: noteKeys.list() });
    queryClient.invalidateQueries({ queryKey: noteKeys.volume() });
    queryClient.invalidateQueries({ queryKey: sourceKeys.list() });
    queryClient.invalidateQueries({ queryKey: noteGroupKeys.all });
    navigation.goBack();
    toaster.success({ titleId: 'screens.noteDetail.deleted' });
  }

  function handleDeleteError(error?: TRequestError) {
    toaster.error({ titleId: error?.data?.errorMessage ?? 'errors.unexpectedError' });
  }

  function handleDeletePressed() {
    popconfirmRef.current?.show({
      type: 'danger',
      titleId: 'screens.noteDetail.delete.title',
      descriptionId: 'screens.noteDetail.delete.description',
      confirmButtonId: 'button.deleteNote',
      onConfirm: () => deleteNote({ noteId }),
    });
  }

  return {
    handleDeletePressed,
    isDeleting,
  };
}

export function useHandleNoteGroups({ note }: TUseHandleNoteGroupsParams) {
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const { data: noteGroups } = useNoteGroups();
  const { data: openAutomationGroupIds } = useOpenAutomationGroupIds({
    options: { noteGroupIds: note.noteGroups.map(({ id }) => id) },
  });
  const noteGroupSelectModalRef = useRef<TNoteGroupSelectModalRef>(null);
  const { addNoteToGroup } = useAddNoteToGroup({
    onSuccess: handleAddSuccess,
    onError: handleAddError,
  });

  function handleAddSuccess(_?: unknown, params?: TNoteGroupMembershipRequestParams) {
    const noteGroup = noteGroups.find(({ id }) => id === params?.noteGroupId);

    queryClient.invalidateQueries({ queryKey: noteGroupKeys.all });
    queryClient.invalidateQueries({ queryKey: noteKeys.detail(note.id) });
    queryClient.invalidateQueries({ queryKey: noteKeys.list() });
    toaster.success({
      titleId: 'screens.noteDetail.addedToGroup',
      titleProps: { values: { group: noteGroup?.title } },
    });
  }

  function handleAddError(error?: TRequestError) {
    toaster.error({ titleId: error?.data?.errorMessage ?? 'errors.unexpectedError' });
  }

  function handleNoteGroupSelect(noteGroup: TNoteGroup) {
    addNoteToGroup({ noteGroupId: noteGroup.id, noteId: note.id });
  }

  function handleAddToGroupPressed() {
    noteGroupSelectModalRef.current?.show({
      noteGroups: getSelectableNoteGroups({ note, noteGroups }),
      emptyTextId: noteGroups.length > 0 ? 'modals.noteGroupSelect.allAdded' : undefined,
      onSelect: handleNoteGroupSelect,
    });
  }

  function handleGroupPressed(noteGroup: TNoteGroupReference) {
    navigation.navigate('GroupDetail', { noteGroupId: noteGroup.id });
  }

  return {
    noteGroupSelectModalRef,
    groupItems: getNoteDetailGroupItems({ note, noteGroups, openAutomationGroupIds }),
    handleAddToGroupPressed,
    handleGroupPressed,
  };
}
