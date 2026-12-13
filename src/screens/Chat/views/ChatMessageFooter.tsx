import React from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import {
  getColorByChatMessageStatus,
  getIconByChatMessageStatus,
  getLabelIdByChatMessageStatus,
} from 'enums/ChatMessageStatus';
import formatTime from 'helpers/formatTime';

import { TChatMessageFooterProps } from '../Chat.types';
import ChatMessageStatusIcon from './ChatMessageStatusIcon';

function ChatMessageFooter({ status, createdAt }: TChatMessageFooterProps) {
  const labelId = getLabelIdByChatMessageStatus(status);
  const color = getColorByChatMessageStatus(status);

  return (
    <Box flexDirection="row" alignItems="center" justifyContent="flex-end" gap="xs" px="s">
      {labelId && <Text textId={labelId} variant="textBodySmall" color={color} />}
      <Text variant="textBodySmall" color="textTertiary">
        {formatTime(createdAt)}
      </Text>
      <ChatMessageStatusIcon icon={getIconByChatMessageStatus(status)} iconColor={color} />
    </Box>
  );
}

export default ChatMessageFooter;
