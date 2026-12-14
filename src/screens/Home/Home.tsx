import React from 'react';
import { StyleSheet } from 'react-native';

import ChatPreviewItem from 'components/ChatPreviewItem';
import ScrollView from 'components/ScrollView';

import { useChatContext } from 'context/ChatProvider';
import useTabHeaderOptions from 'hooks/useTabHeaderOptions';
import spacing from 'theme/spacing';

import { useHomeData, useHomeHeader, useHomeNavigation, useOpenChatOnShare } from './Home.hooks';
import { hasVolumeData } from './Home.helpers';
import HomeGroups from './views/HomeGroups';
import HomeHero from './views/HomeHero';
import HomeLatestNotes from './views/HomeLatestNotes';
import HomeVolume from './views/HomeVolume';

function Home() {
  const { chatState } = useChatContext();
  const { noteGroups, openAutomationGroupIds, noteVolume, latestNotes } = useHomeData();
  const { openChat, openNotes, openGroups, openNoteGroup, openNote } = useHomeNavigation();
  const lastMessage = chatState.messages[chatState.messages.length - 1];

  useTabHeaderOptions();
  useHomeHeader();
  useOpenChatOnShare();

  return (
    <ScrollView contentStyle={styles.content}>
      {noteVolume && <HomeHero monthNoteCount={noteVolume.monthNoteCount} />}
      <ChatPreviewItem lastMessage={lastMessage} onPress={openChat} />
      {noteGroups.length > 0 && (
        <HomeGroups
          noteGroups={noteGroups}
          openAutomationGroupIds={openAutomationGroupIds}
          onSeeAllPress={openGroups}
          onNoteGroupPress={openNoteGroup}
        />
      )}
      {noteVolume && hasVolumeData(noteVolume) && <HomeVolume noteVolume={noteVolume} />}
      {latestNotes.length > 0 && (
        <HomeLatestNotes
          latestNotes={latestNotes}
          onSeeAllPress={openNotes}
          onNotePress={openNote}
        />
      )}
    </ScrollView>
  );
}

export default Home;

const styles = StyleSheet.create({
  content: {
    gap: spacing.l,
    paddingBottom: spacing.l,
  },
});
