import React from 'react';
import { Linking, Pressable } from 'react-native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { Link03Icon } from 'components/Icons';

import { NOOP } from 'constants/noop';
import isWebUrl from 'helpers/isWebUrl';

import {
  MESSAGE_LINK_BORDER_RADIUS,
  MESSAGE_LINK_ICON_SIZE,
  MESSAGE_PRESSED_OPACITY,
} from '../Chat.constants';
import { getLinkHost, getLinkTitle } from '../Chat.helpers';
import { TChatMessageLinkProps } from '../Chat.types';

function ChatMessageLink({ url }: TChatMessageLinkProps) {
  function handlePress() {
    if (isWebUrl(url)) {
      Linking.openURL(url).catch(NOOP);
    }
  }

  return (
    <Pressable accessibilityRole="link" onPress={handlePress} testID="chatMessageLink">
      {({ pressed }) => (
        <Box
          px="sm"
          py="s"
          gap="xxs"
          borderRadius={MESSAGE_LINK_BORDER_RADIUS}
          backgroundColor="backgroundTertiary"
          opacity={pressed ? MESSAGE_PRESSED_OPACITY : 1}>
          <Text variant="textBodySubBold" numberOfLines={1}>
            {getLinkTitle(url)}
          </Text>
          <Box flexDirection="row" alignItems="center" gap="xs">
            <Link03Icon
              width={MESSAGE_LINK_ICON_SIZE}
              height={MESSAGE_LINK_ICON_SIZE}
              iconColor="textTertiary"
            />
            <Text variant="textBodySmall" color="textTertiary" numberOfLines={1}>
              {getLinkHost(url)}
            </Text>
          </Box>
        </Box>
      )}
    </Pressable>
  );
}

export default ChatMessageLink;
