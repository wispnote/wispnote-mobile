import { NOOP } from 'constants/noop';

import { TChatDispatch, TChatState } from './ChatProvider.types';

export const INITIAL_STATE: TChatState = {
  isLoaded: false,
  isPersistable: false,
  messages: [],
};

export const INITIAL_DISPATCH: TChatDispatch = {
  addMessage: NOOP,
  updateMessage: NOOP,
  removeMessagesByNoteId: NOOP,
  setSharedDraft: NOOP,
  clearSharedDraft: NOOP,
  clear: NOOP,
};
