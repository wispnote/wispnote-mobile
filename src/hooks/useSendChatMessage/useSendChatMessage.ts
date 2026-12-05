import { useCreateNote } from 'api/notes';
import { useChatContext } from 'context/ChatProvider';
import { TChatMessage } from 'types/chat';
import ChatMessageStatus from 'enums/ChatMessageStatus';
import { buildCreateNoteParams } from 'helpers/chatNote';
import generateId from 'helpers/generateId';

import { TDeliverChatMessageParams, TSendChatMessageParams } from './useSendChatMessage.types';

// The message is shown at once and the note is created behind it. Typed messages and shared content
// both go through here.
function useSendChatMessage() {
  const { chatDispatch } = useChatContext();
  const { createNote } = useCreateNote();

  async function deliverMessage({ id, text, origin }: TDeliverChatMessageParams) {
    try {
      const response = await createNote(buildCreateNoteParams({ text, origin }));

      if (response.errorCode) {
        chatDispatch.updateMessage(id, { status: ChatMessageStatus.FAILED });
        return;
      }

      chatDispatch.updateMessage(id, {
        status: ChatMessageStatus.SENT,
        noteId: response.result.id,
      });
    } catch {
      chatDispatch.updateMessage(id, { status: ChatMessageStatus.FAILED });
    }
  }

  function sendMessage({ text, origin = 'chat' }: TSendChatMessageParams) {
    const trimmedText = text.trim();

    if (!trimmedText) {
      return;
    }

    const message: TChatMessage = {
      id: generateId(),
      text: trimmedText,
      origin,
      status: ChatMessageStatus.SENDING,
      createdAt: new Date().toISOString(),
    };

    chatDispatch.addMessage(message);
    deliverMessage(message);
  }

  function retryMessage(message: TChatMessage) {
    chatDispatch.updateMessage(message.id, { status: ChatMessageStatus.SENDING });
    deliverMessage(message);
  }

  return {
    sendMessage,
    retryMessage,
  };
}

export default useSendChatMessage;
