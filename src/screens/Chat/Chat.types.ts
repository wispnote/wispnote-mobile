import { FC } from 'react';

import { TThemeColorKey } from 'theme/theme.types';
import { TChatMessage } from 'types/chat';
import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

export type TChatDayItem = {
  type: 'day';
  key: string;
  labelId?: TI18nId;
  label?: string;
};

export type TChatMessageItem = {
  type: 'message';
  key: string;
  message: TChatMessage;
};

export type TChatListItem = TChatDayItem | TChatMessageItem;

export type TChatMessageListProps = {
  messages: TChatMessage[];
  topInset: number;
  onRetry: (message: TChatMessage) => void;
  onMessagePress: (message: TChatMessage) => void;
};

export type TChatMessageProps = {
  message: TChatMessage;
  onRetry?: (message: TChatMessage) => void;
  onPress?: (message: TChatMessage) => void;
};

export type TChatMessageFooterProps = Pick<TChatMessage, 'status' | 'createdAt'>;

export type TChatMessageStatusIconProps = {
  icon: FC<TIconProps>;
  iconColor: TThemeColorKey;
};

export type TChatMessageTextProps = Pick<TChatMessage, 'text'>;

export type TChatMessageLinkProps = {
  url: string;
};

export type TChatMessageTextSegment = {
  text: string;
  url?: string;
};

export type TChatDayChipProps = Pick<TChatDayItem, 'labelId' | 'label'>;

export type TChatHeaderTitleProps = {
  todayCount: number;
};

export type TChatInputProps = {
  onSend: (text: string) => void;
  sharedText?: string;
  onSharedTextApplied?: () => void;
};

export type TChatInputAttachmentProps = {
  url: string;
  onRemove: () => void;
};

export type TUseChatHeaderParams = {
  messages: TChatMessage[];
};
