import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import Box from 'components/core/Box';

import { isChatMessageFailed } from 'enums/ChatMessageStatus';

import {
  MESSAGE_BORDER_RADIUS,
  MESSAGE_MAX_WIDTH,
  MESSAGE_TAIL_BORDER_RADIUS,
} from '../Chat.constants';
import { TChatMessageProps } from '../Chat.types';
import ChatMessageFooter from './ChatMessageFooter';
import ChatMessageText from './ChatMessageText';

function ChatMessage({ message, onRetry }: TChatMessageProps) {
  const isFailed = isChatMessageFailed(message.status);

  function handlePress() {
    onRetry?.(message);
  }

  return (
    <Pressable
      style={styles.container}
      disabled={!isFailed}
      onPress={handlePress}
      testID="chatMessage">
      <Box
        px="sm"
        py="s"
        backgroundColor={isFailed ? 'statusErrorGhost' : 'backgroundElevated'}
        borderRadius={MESSAGE_BORDER_RADIUS}
        borderBottomRightRadius={MESSAGE_TAIL_BORDER_RADIUS}>
        <ChatMessageText text={message.text} />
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
