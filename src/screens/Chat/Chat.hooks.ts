import { useRef } from 'react';

import { useChatContext } from 'context/ChatProvider';
import useSendChatMessage from 'hooks/useSendChatMessage';

// A draft that came from another app's share sheet is sent with origin "share", so the note
// records where it came from. The flag resets after each send.
export function useChatComposer() {
  const { chatState, chatDispatch } = useChatContext();
  const { sendMessage, retryMessage } = useSendChatMessage();
  const hasSharedDraftRef = useRef(false);

  function handleSharedDraftApplied() {
    hasSharedDraftRef.current = true;
    chatDispatch.clearSharedDraft();
  }

  function handleSend(text: string) {
    sendMessage({ text, origin: hasSharedDraftRef.current ? 'share' : 'chat' });
    hasSharedDraftRef.current = false;
  }

  return {
    sharedDraft: chatState.sharedDraft,
    handleSharedDraftApplied,
    handleSend,
    retryMessage,
  };
}
