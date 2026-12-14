import React, { useMemo } from 'react';
import { FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';

import Box from 'components/core/Box';

import spacing from 'theme/spacing';

import { getChatListItems } from '../Chat.helpers';
import { TChatListItem, TChatMessageListProps } from '../Chat.types';
import ChatDayChip from './ChatDayChip';
import ChatMessage from './ChatMessage';

function ChatMessageList({ messages, topInset, onRetry, onMessagePress }: TChatMessageListProps) {
  const listItems = useMemo(() => getChatListItems(messages), [messages]);

  function renderItem({ item }: ListRenderItemInfo<TChatListItem>) {
    if (item.type === 'day') {
      return <ChatDayChip labelId={item.labelId} label={item.label} />;
    }

    return <ChatMessage message={item.message} onRetry={onRetry} onPress={onMessagePress} />;
  }

  function renderSeparator() {
    return <Box height={spacing.s} />;
  }

  return (
    <FlatList
      inverted
      data={listItems}
      keyExtractor={(item) => item.key}
      renderItem={renderItem}
      ItemSeparatorComponent={renderSeparator}
      ListFooterComponent={<Box height={topInset} />}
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
