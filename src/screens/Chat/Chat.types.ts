import { TChatMessage } from 'types/chat';

export type TChatMessageListProps = {
  messages: TChatMessage[];
  onRetry: (message: TChatMessage) => void;
};

export type TChatMessageProps = {
  message: TChatMessage;
  onRetry?: (message: TChatMessage) => void;
};

export type TChatMessageFooterProps = Pick<TChatMessage, 'status' | 'createdAt'>;

export type TChatMessageTextProps = Pick<TChatMessage, 'text'>;

export type TChatMessageTextSegment = {
  text: string;
  url?: string;
};

export type TChatInputProps = {
  onSend: (text: string) => void;
  sharedText?: string;
  onSharedTextApplied?: () => void;
};
