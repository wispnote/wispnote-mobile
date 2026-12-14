import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import Box from 'components/core/Box';

import { isChatMessageFailed } from 'enums/ChatMessageStatus';
import { splitTextAndUrl } from 'helpers/chatNote';

import {
  MESSAGE_BORDER_RADIUS,
  MESSAGE_MAX_WIDTH,
  MESSAGE_TAIL_BORDER_RADIUS,
} from '../Chat.constants';
import { TChatMessageProps } from '../Chat.types';
import ChatMessageFooter from './ChatMessageFooter';
import ChatMessageLink from './ChatMessageLink';
import ChatMessageText from './ChatMessageText';

function ChatMessage({ message, onRetry, onPress }: TChatMessageProps) {
  const isFailed = isChatMessageFailed(message.status);
  const { url, text } = splitTextAndUrl(message.text);

  function handlePress() {
    if (isFailed) {
      onRetry?.(message);
      return;
    }

    onPress?.(message);
  }

  return (
    <Pressable
      style={styles.container}
      disabled={!isFailed && !message.noteId}
      onPress={handlePress}
      testID="chatMessage">
      <Box
        p="xs"
        pb="s"
        gap="xs"
        backgroundColor={isFailed ? 'statusErrorGhost' : 'chatBubble'}
        borderRadius={MESSAGE_BORDER_RADIUS}
        borderBottomRightRadius={MESSAGE_TAIL_BORDER_RADIUS}>
        {url && <ChatMessageLink url={url} />}
        {!!text && (
          <Box px="s" pt="xs">
            <ChatMessageText text={text} />
          </Box>
        )}
        <ChatMessageFooter status={message.status} createdAt={message.createdAt} />
      </Box>
    </Pressable>
  );
}

export default memo(ChatMessage);

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-end',
    maxWidth: MESSAGE_MAX_WIDTH,
  },
});
