import React from 'react';
import { StyleSheet } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { useHeaderHeight } from '@react-navigation/elements';

import Box from 'components/core/Box';
import ListEmptyContent from 'components/ListEmptyContent';

import { useChatContext } from 'context/ChatProvider';
import { TNavigationProps } from 'screens/AppNavigation.types';
import { TChatMessage } from 'types/chat';

import { useChatComposer, useChatHeader } from './Chat.hooks';
import ChatInput from './views/ChatInput';
import ChatMessageList from './views/ChatMessageList';

function Chat({ navigation }: TNavigationProps<'Chat'>) {
  const headerHeight = useHeaderHeight();
  const { chatState } = useChatContext();
  const { sharedDraft, handleSharedDraftApplied, handleSend, retryMessage } = useChatComposer();

  useChatHeader({ messages: chatState.messages });

  function handleMessagePress(message: TChatMessage) {
    if (message.noteId) {
      navigation.navigate('NoteDetail', { noteId: message.noteId });
    }
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <Box flex={1}>
        {chatState.isLoaded && chatState.messages.length === 0 ? (
          <ListEmptyContent
            titleId="screens.chat.empty.title"
            descriptionId="screens.chat.empty.description"
          />
        ) : (
          <ChatMessageList
            messages={chatState.messages}
            topInset={headerHeight}
            onRetry={retryMessage}
            onMessagePress={handleMessagePress}
          />
        )}
      </Box>
      <ChatInput
        onSend={handleSend}
        sharedText={sharedDraft}
        onSharedTextApplied={handleSharedDraftApplied}
      />
    </KeyboardAvoidingView>
  );
}

export default Chat;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
