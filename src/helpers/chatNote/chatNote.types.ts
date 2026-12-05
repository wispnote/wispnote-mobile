import { TChatMessageOrigin } from 'types/chat';

export type TBuildCreateNoteParams = {
  text: string;
  origin: TChatMessageOrigin;
};

export type TSplitTextAndUrl = {
  url?: string;
  text: string;
};
