import React, { createContext, ReactElement, useContext, useEffect, useState } from 'react';

import storage, { STORAGE_KEYS } from 'helpers/storage';
import { TChatMessage } from 'types/chat';
import { TChildrenOnly } from 'types/common';

import { INITIAL_DISPATCH, INITIAL_STATE } from './ChatProvider.constants';
import { restoreMessages } from './ChatProvider.helpers';
import { TChatContext, TChatState } from './ChatProvider.types';

const chatContext = createContext<TChatContext>({
  chatState: INITIAL_STATE,
  chatDispatch: INITIAL_DISPATCH,
});

function ChatProvider({ children }: TChildrenOnly): ReactElement {
  const [state, setState] = useState<TChatState>(INITIAL_STATE);

  useEffect(() => {
    async function loadMessages() {
      try {
        const messages = await storage.readStorage<TChatMessage[]>(STORAGE_KEYS.CHAT_MESSAGES);

        setState((prevState) => ({
          ...prevState,
          isLoaded: true,
          isPersistable: true,
          messages: restoreMessages(messages),
        }));
      } catch {
        // The history could not be read. Show an empty chat, but never write over what is on disk.
        setState((prevState) => ({ ...prevState, isLoaded: true }));
      }
    }

    loadMessages();
  }, []);

  useEffect(() => {
    if (state.isPersistable) {
      storage.writeStorage(STORAGE_KEYS.CHAT_MESSAGES, state.messages);
    }
  }, [state.isPersistable, state.messages]);

  function addMessage(message: TChatMessage) {
    setState((prevState) => ({ ...prevState, messages: [...prevState.messages, message] }));
  }

  function updateMessage(id: string, changes: Partial<TChatMessage>) {
    setState((prevState) => ({
      ...prevState,
      messages: prevState.messages.map((message) =>
        message.id === id ? { ...message, ...changes } : message
      ),
    }));
  }

  function removeMessagesByNoteId(noteId: string) {
    setState((prevState) => ({
      ...prevState,
      messages: prevState.messages.filter((message) => message.noteId !== noteId),
    }));
  }

  function setSharedDraft(text: string) {
    setState((prevState) => ({ ...prevState, sharedDraft: text }));
  }

  function clearSharedDraft() {
    setState((prevState) => ({ ...prevState, sharedDraft: undefined }));
  }

  function clear() {
    setState({ isLoaded: true, isPersistable: true, messages: [] });
  }

  const value: TChatContext = {
    chatState: state,
    chatDispatch: {
      addMessage,
      updateMessage,
      removeMessagesByNoteId,
      setSharedDraft,
      clearSharedDraft,
      clear,
    },
  };

  return <chatContext.Provider value={value}>{children}</chatContext.Provider>;
}

export default ChatProvider;

export const useChatContext = (): TChatContext => useContext(chatContext);
