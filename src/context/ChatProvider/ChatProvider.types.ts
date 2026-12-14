import { TChatMessage } from 'types/chat';

export type TChatState = {
  isLoaded: boolean;
  isPersistable: boolean;
  messages: TChatMessage[];
  sharedDraft?: string;
};

export type TChatDispatch = {
  addMessage: (message: TChatMessage) => void;
  updateMessage: (id: string, changes: Partial<TChatMessage>) => void;
  removeMessagesByNoteId: (noteId: string) => void;
  setSharedDraft: (text: string) => void;
  clearSharedDraft: () => void;
  clear: () => void;
};

export type TChatContext = {
  chatState: TChatState;
  chatDispatch: TChatDispatch;
};
