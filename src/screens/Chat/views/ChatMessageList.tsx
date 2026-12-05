import React, { useMemo } from 'react';
import { FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';

import Box from 'components/core/Box';

import spacing from 'theme/spacing';
import { TChatMessage } from 'types/chat';

import { TChatMessageListProps } from '../Chat.types';
import ChatMessage from './ChatMessage';

function ChatMessageList({ messages, onRetry }: TChatMessageListProps) {
  // Inverted list: the newest message is first in the data and drawn at the bottom.
  const newestFirst = useMemo(() => [...messages].reverse(), [messages]);

  function renderMessage({ item }: ListRenderItemInfo<TChatMessage>) {
    return <ChatMessage message={item} onRetry={onRetry} />;
  }

  function renderSeparator() {
    return <Box height={spacing.s} />;
  }

  return (
    <FlatList
      inverted
      data={newestFirst}
      keyExtractor={(item) => item.id}
      renderItem={renderMessage}
      ItemSeparatorComponent={renderSeparator}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
      showsVerticalScrollIndicator={false}
      testID="chatMessageList"
    />
  );
}

export default ChatMessageList;

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.m,
  },
});
