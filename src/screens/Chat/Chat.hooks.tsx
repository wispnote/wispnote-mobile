import React, { useLayoutEffect, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';

import { useChatContext } from 'context/ChatProvider';
import useSendChatMessage from 'hooks/useSendChatMessage';

import { getTodayCount } from './Chat.helpers';
import { TUseChatHeaderParams } from './Chat.types';
import ChatHeaderTitle from './views/ChatHeaderTitle';

export function useChatHeader({ messages }: TUseChatHeaderParams) {
  const navigation = useNavigation();
  const todayCount = getTodayCount(messages);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitleAlign: 'left',
      headerTitle: () => <ChatHeaderTitle todayCount={todayCount} />,
    });
  }, [todayCount]);
}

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
