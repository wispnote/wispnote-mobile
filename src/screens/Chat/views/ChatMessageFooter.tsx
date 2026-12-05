import React from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import {
  getColorByChatMessageStatus,
  getLabelIdByChatMessageStatus,
} from 'enums/ChatMessageStatus';
import formatTime from 'helpers/formatTime';

import { TChatMessageFooterProps } from '../Chat.types';

function ChatMessageFooter({ status, createdAt }: TChatMessageFooterProps) {
  const labelId = getLabelIdByChatMessageStatus(status);
  const color = getColorByChatMessageStatus(status);

  return (
    <Box flexDirection="row" justifyContent="flex-end" gap="xs" mt="xxs">
      {labelId && <Text textId={labelId} variant="caption" color={color} />}
      <Text variant="caption" color="textTertiary">
        {formatTime(createdAt)}
      </Text>
    </Box>
  );
}

export default ChatMessageFooter;
