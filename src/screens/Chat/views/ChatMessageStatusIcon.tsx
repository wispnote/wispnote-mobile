import React from 'react';

import { MESSAGE_STATUS_ICON_SIZE } from '../Chat.constants';
import { TChatMessageStatusIconProps } from '../Chat.types';

function ChatMessageStatusIcon({ icon: Icon, iconColor }: TChatMessageStatusIconProps) {
  return (
    <Icon
      width={MESSAGE_STATUS_ICON_SIZE}
      height={MESSAGE_STATUS_ICON_SIZE}
      iconColor={iconColor}
    />
  );
}

export default ChatMessageStatusIcon;
