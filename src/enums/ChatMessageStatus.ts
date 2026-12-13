import { FC } from 'react';

import { AlertCircleIcon, CheckIcon, ClockIcon } from 'components/Icons';

import { TThemeColorKey } from 'theme/theme.types';
import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

enum ChatMessageStatus {
  SENDING = 'SENDING',
  SENT = 'SENT',
  FAILED = 'FAILED',
}

const MAP: Record<
  ChatMessageStatus,
  { labelId?: TI18nId; color: TThemeColorKey; icon: FC<TIconProps> }
> = {
  [ChatMessageStatus.SENDING]: {
    labelId: 'label.chatMessage.sending',
    color: 'textTertiary',
    icon: ClockIcon,
  },
  [ChatMessageStatus.SENT]: {
    color: 'accent',
    icon: CheckIcon,
  },
  [ChatMessageStatus.FAILED]: {
    labelId: 'label.chatMessage.failed',
    color: 'statusErrorPrimary',
    icon: AlertCircleIcon,
  },
};

export function getLabelIdByChatMessageStatus(status: ChatMessageStatus): TI18nId | undefined {
  return MAP[status]?.labelId;
}

export function getColorByChatMessageStatus(status: ChatMessageStatus): TThemeColorKey {
  return MAP[status]?.color ?? 'textTertiary';
}

export function getIconByChatMessageStatus(status: ChatMessageStatus): FC<TIconProps> {
  return MAP[status]?.icon ?? ClockIcon;
}

export function isChatMessageFailed(status: ChatMessageStatus): boolean {
  return status === ChatMessageStatus.FAILED;
}

export function isChatMessageSent(status: ChatMessageStatus): boolean {
  return status === ChatMessageStatus.SENT;
}

export default ChatMessageStatus;
