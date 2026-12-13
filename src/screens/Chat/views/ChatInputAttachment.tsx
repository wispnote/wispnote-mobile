import React from 'react';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import IconButton from 'components/core/IconButton';
import Text from 'components/core/Text';
import { XCloseIcon } from 'components/Icons';

import { ATTACHMENT_ACCENT_WIDTH, ATTACHMENT_BORDER_RADIUS } from '../Chat.constants';
import { getLinkTitle } from '../Chat.helpers';
import { TChatInputAttachmentProps } from '../Chat.types';

function ChatInputAttachment({ url, onRemove }: TChatInputAttachmentProps) {
  const { t } = useTranslation();

  return (
    <Box
      flexDirection="row"
      alignItems="center"
      gap="s"
      pl="sm"
      pr="xs"
      py="xs"
      borderRadius={ATTACHMENT_BORDER_RADIUS}
      borderLeftWidth={ATTACHMENT_ACCENT_WIDTH}
      borderColor="accent"
      backgroundColor="backgroundTertiary"
      testID="chatInputAttachment">
      <Box flex={1}>
        <Text textId="screens.chat.addingNoteTo" variant="textBodySmall" color="accent" />
        <Text numberOfLines={1}>{getLinkTitle(url)}</Text>
      </Box>
      <IconButton
        icon={XCloseIcon}
        size="small"
        onPress={onRemove}
        accessibilityLabel={t('button.cancel')}
        testID="chatInputAttachmentRemove"
      />
    </Box>
  );
}

export default ChatInputAttachment;
