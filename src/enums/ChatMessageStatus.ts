import { TThemeColorKey } from 'theme/theme.types';
import { TI18nId } from 'types/common';

enum ChatMessageStatus {
  SENDING = 'SENDING',
  SENT = 'SENT',
  FAILED = 'FAILED',
}

const MAP: Record<ChatMessageStatus, { labelId?: TI18nId; color: TThemeColorKey }> = {
  [ChatMessageStatus.SENDING]: {
    labelId: 'label.chatMessage.sending',
    color: 'textTertiary',
  },
  [ChatMessageStatus.SENT]: {
    color: 'textTertiary',
  },
  [ChatMessageStatus.FAILED]: {
    labelId: 'label.chatMessage.failed',
    color: 'statusErrorPrimary',
  },
};

export function getLabelIdByChatMessageStatus(status: ChatMessageStatus): TI18nId | undefined {
  return MAP[status]?.labelId;
}

export function getColorByChatMessageStatus(status: ChatMessageStatus): TThemeColorKey {
  return MAP[status]?.color ?? 'textTertiary';
}

export function isChatMessageFailed(status: ChatMessageStatus): boolean {
  return status === ChatMessageStatus.FAILED;
}

export function isChatMessageSent(status: ChatMessageStatus): boolean {
  return status === ChatMessageStatus.SENT;
}

export default ChatMessageStatus;
