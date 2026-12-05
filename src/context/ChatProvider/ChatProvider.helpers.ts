import ChatMessageStatus from 'enums/ChatMessageStatus';
import { TChatMessage } from 'types/chat';

// A message still marked as sending when the app starts never got its answer: the app was closed
// mid-request. Show it as failed so it can be retried.
export function restoreMessages(messages: TChatMessage[] = []): TChatMessage[] {
  return messages.map((message) =>
    message.status === ChatMessageStatus.SENDING
      ? { ...message, status: ChatMessageStatus.FAILED }
      : message
  );
}
