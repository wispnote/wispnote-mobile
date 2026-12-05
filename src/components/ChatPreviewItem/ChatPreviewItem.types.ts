import { TChatMessage } from 'types/chat';

export type TChatPreviewItemProps = {
  lastMessage?: TChatMessage;
  onPress: () => void;
};
