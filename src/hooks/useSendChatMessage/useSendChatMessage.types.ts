import { TChatMessage, TChatMessageOrigin } from 'types/chat';

export type TSendChatMessageParams = {
  text: string;
  origin?: TChatMessageOrigin;
};

export type TDeliverChatMessageParams = Pick<TChatMessage, 'id' | 'text' | 'origin'>;
