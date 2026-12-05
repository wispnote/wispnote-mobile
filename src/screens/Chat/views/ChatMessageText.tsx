import React, { useMemo } from 'react';
import { Linking } from 'react-native';

import Text from 'components/core/Text';

import { NOOP } from 'constants/noop';

import { getMessageTextSegments } from '../Chat.helpers';
import { TChatMessageTextProps } from '../Chat.types';

function ChatMessageText({ text }: TChatMessageTextProps) {
  const segments = useMemo(() => getMessageTextSegments(text), [text]);

  function handleLinkPress(url: string) {
    Linking.openURL(url).catch(NOOP);
  }

  return (
    <Text selectable>
      {segments.map((segment, index) =>
        segment.url ? (
          <Text
            key={index}
            color="sourceWeb"
            textDecorationLine="underline"
            accessibilityRole="link"
            onPress={() => handleLinkPress(segment.url as string)}>
            {segment.text}
          </Text>
        ) : (
          segment.text
        )
      )}
    </Text>
  );
}

export default ChatMessageText;
