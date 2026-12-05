import React, { memo } from 'react';
import { Pressable } from 'react-native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { ChevronRightIcon, Edit05Icon } from 'components/Icons';

import formatTime from 'helpers/formatTime';

import {
  CHAT_PREVIEW_BORDER_RADIUS,
  CHAT_PREVIEW_ICON_BOX_SIZE,
  CHAT_PREVIEW_PRESSED_OPACITY,
} from './ChatPreviewItem.constants';
import { TChatPreviewItemProps } from './ChatPreviewItem.types';

function ChatPreviewItem({ lastMessage, onPress }: TChatPreviewItemProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} testID="chatPreviewItem">
      {({ pressed }) => (
        <Box
          flexDirection="row"
          alignItems="center"
          gap="sm"
          p="sm"
          borderRadius={CHAT_PREVIEW_BORDER_RADIUS}
          backgroundColor="backgroundElevated"
          opacity={pressed ? CHAT_PREVIEW_PRESSED_OPACITY : 1}>
          <Box
            width={CHAT_PREVIEW_ICON_BOX_SIZE}
            height={CHAT_PREVIEW_ICON_BOX_SIZE}
            borderRadius={CHAT_PREVIEW_ICON_BOX_SIZE / 2}
            alignItems="center"
            justifyContent="center"
            backgroundColor="buttonGhost">
            <Edit05Icon iconColor="textSecondary" />
          </Box>
          <Box flex={1} gap="xxs">
            <Box flexDirection="row" alignItems="center" justifyContent="space-between" gap="s">
              <Text textId="label.noteToSelf" variant="textBodyBold" />
              {lastMessage && (
                <Text variant="caption" color="textTertiary">
                  {formatTime(lastMessage.createdAt)}
                </Text>
              )}
            </Box>
            {lastMessage ? (
              <Text variant="textBodySub" color="textSecondary" numberOfLines={1}>
                {lastMessage.text}
              </Text>
            ) : (
              <Text
                textId="label.chatPreview.empty"
                variant="textBodySub"
                color="textSecondary"
                numberOfLines={1}
              />
            )}
          </Box>
          <ChevronRightIcon width={20} height={20} iconColor="textTertiary" />
        </Box>
      )}
    </Pressable>
  );
}

export default memo(ChatPreviewItem);
