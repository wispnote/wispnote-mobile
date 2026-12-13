import React, { memo } from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { DAY_CHIP_BORDER_RADIUS } from '../Chat.constants';
import { TChatDayChipProps } from '../Chat.types';

function ChatDayChip({ labelId, label }: TChatDayChipProps) {
  return (
    <Box
      alignSelf="center"
      px="sm"
      py="xs"
      my="xs"
      borderRadius={DAY_CHIP_BORDER_RADIUS}
      borderWidth={1}
      borderColor="borderDivider"
      backgroundColor="backgroundTertiary">
      <Text textId={labelId} variant="textBodySmall" color="textSecondary">
        {label}
      </Text>
    </Box>
  );
}

export default memo(ChatDayChip);
