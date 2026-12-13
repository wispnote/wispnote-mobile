import React from 'react';
import { useTranslation } from 'react-i18next';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { WispLogoIcon } from 'components/Icons';

import { TChatHeaderTitleProps } from '../Chat.types';

function ChatHeaderTitle({ todayCount }: TChatHeaderTitleProps) {
  const { t } = useTranslation();

  return (
    <Box flexDirection="row" alignItems="center" gap="sm" ml="s" testID="chatHeaderTitle">
      <Avatar
        size="small"
        icon={WispLogoIcon}
        iconColor="brandForeground"
        backgroundColor="brandBackground"
        borderColor="transparent"
      />
      <Box>
        <Text textId="label.quickNote" variant="textBodyBold" numberOfLines={1} />
        <Text variant="textBodySmall" color="textTertiary" numberOfLines={1}>
          {t('screens.chat.status', { count: todayCount })}
        </Text>
      </Box>
    </Box>
  );
}

export default ChatHeaderTitle;
