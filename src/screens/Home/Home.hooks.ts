import { useEffect, useLayoutEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

import { useOpenAutomationGroupIds } from 'api/automations';
import { useNoteGroups } from 'api/noteGroups';
import { TNoteGroup } from 'api/noteGroups/noteGroups.types';
import { useNotes, useNoteVolume } from 'api/notes';
import { TNote } from 'api/notes/notes.types';
import { useSources } from 'api/sources';
import { NOTE_SOURCES_SIZE } from 'constants/notes';
import { useChatContext } from 'context/ChatProvider';
import getNotesWithSources from 'helpers/getNotesWithSources';
import useHeaderButtons from 'hooks/useHeaderButtons';

import { LATEST_NOTES_SIZE } from './Home.constants';

export function useHomeNavigation() {
  const navigation = useNavigation();

  function openChat() {
    navigation.navigate('Chat');
  }

  function openNotes() {
    navigation.navigate('Dashboard', { screen: 'NotesStack' });
  }

  function openGroups() {
    navigation.navigate('Dashboard', { screen: 'GroupsStack' });
  }

  function openNoteGroup(noteGroup: TNoteGroup) {
    navigation.navigate('GroupDetail', { noteGroupId: noteGroup.id });
  }

  function openNote(note: TNote) {
    navigation.navigate('NoteDetail', { noteId: note.id });
  }

  return { openChat, openNotes, openGroups, openNoteGroup, openNote };
}

export function useHomeHeader() {
  const navigation = useNavigation();
  const { renderRightButtons } = useHeaderButtons();
  const { openNotes } = useHomeNavigation();

  useLayoutEffect(() => {
    navigation.setOptions(
      renderRightButtons([{ type: 'button', icon: 'searchMdIcon', onPress: openNotes }])
    );
  }, []);
}

export function useHomeData() {
  const { data: noteGroups } = useNoteGroups();
  const { data: notes } = useNotes({ options: { size: LATEST_NOTES_SIZE } });
  const { data: sources } = useSources({ options: { size: NOTE_SOURCES_SIZE } });
  const { data: noteVolume } = useNoteVolume();
  const { data: openAutomationGroupIds } = useOpenAutomationGroupIds({
    options: { noteGroupIds: noteGroups.map(({ id }) => id) },
  });

  return {
    noteGroups,
    openAutomationGroupIds,
    noteVolume,
    latestNotes: getNotesWithSources(notes, sources),
  };
}

export function useOpenChatOnShare() {
  const navigation = useNavigation();
  const { chatState } = useChatContext();

  useEffect(() => {
    if (chatState.sharedDraft) {
      navigation.navigate('Chat');
    }
  }, [chatState.sharedDraft]);
}
