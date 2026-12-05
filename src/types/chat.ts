import ChatMessageStatus from 'enums/ChatMessageStatus';

export type TChatMessageOrigin = 'chat' | 'share';

export type TChatMessage = {
  id: string;
  text: string;
  origin: TChatMessageOrigin;
  status: ChatMessageStatus;
  createdAt: string;
  noteId?: string;
};
