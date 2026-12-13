import React, { memo } from 'react';
import { Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import Card from 'components/core/Card';
import Text from 'components/core/Text';
import { CheckIcon, WispLogoIcon } from 'components/Icons';

import { isChatMessageSent } from 'enums/ChatMessageStatus';
import formatTime from 'helpers/formatTime';

import {
  CHAT_PREVIEW_PRESSED_OPACITY,
  CHAT_PREVIEW_STATUS_ICON_SIZE,
} from './ChatPreviewItem.constants';
import { TChatPreviewItemProps } from './ChatPreviewItem.types';

function ChatPreviewItem({ lastMessage, onPress }: TChatPreviewItemProps) {
  const { t } = useTranslation();

  return (
    <Pressable accessibilityRole="button" onPress={onPress} testID="chatPreviewItem">
      {({ pressed }) => (
        <Card
          flexDirection="row"
          alignItems="center"
          gap="sm"
          py="sm"
          opacity={pressed ? CHAT_PREVIEW_PRESSED_OPACITY : 1}>
          <Avatar
            size="smallMedium"
            icon={WispLogoIcon}
            iconColor="brandForeground"
            backgroundColor="brandBackground"
            borderColor="transparent"
          />
          <Box flex={1} gap="xxs">
            <Box flexDirection="row" alignItems="center" justifyContent="space-between" gap="s">
              <Text textId="label.quickNote" variant="textBodyBold" numberOfLines={1} />
              {lastMessage && (
                <Text variant="textBodySmall" color="textTertiary">
                  {formatTime(lastMessage.createdAt)}
                </Text>
              )}
            </Box>
            {lastMessage ? (
              <Box flexDirection="row" alignItems="center" gap="xs">
                {isChatMessageSent(lastMessage.status) && (
                  <CheckIcon
                    width={CHAT_PREVIEW_STATUS_ICON_SIZE}
                    height={CHAT_PREVIEW_STATUS_ICON_SIZE}
                    iconColor="accent"
                  />
                )}
                <Box flex={1}>
                  <Text color="textSecondary" numberOfLines={1}>
                    {t('label.chatPreview.you', { text: lastMessage.text })}
                  </Text>
                </Box>
              </Box>
            ) : (
              <Text textId="label.chatPreview.empty" color="textSecondary" numberOfLines={1} />
            )}
          </Box>
        </Card>
      )}
    </Pressable>
  );
}

export default memo(ChatPreviewItem);
