import React, { memo } from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { ZapIcon } from 'components/Icons';

import {
  AUTOMATION_CHIP_BORDER_RADIUS,
  AUTOMATION_CHIP_FILL_OPACITY,
  AUTOMATION_CHIP_HEIGHT,
  AUTOMATION_CHIP_ICON_SIZE,
} from './NoteGroupAutomationChip.constants';

function NoteGroupAutomationChip() {
  return (
    <Box
      flexDirection="row"
      alignItems="center"
      gap="xs"
      height={AUTOMATION_CHIP_HEIGHT}
      px="s"
      overflow="hidden"
      borderRadius={AUTOMATION_CHIP_BORDER_RADIUS}
      testID="noteGroupAutomationChip">
      <Box
        position="absolute"
        left={0}
        right={0}
        top={0}
        bottom={0}
        backgroundColor="textOnColor"
        opacity={AUTOMATION_CHIP_FILL_OPACITY}
      />
      <ZapIcon
        width={AUTOMATION_CHIP_ICON_SIZE}
        height={AUTOMATION_CHIP_ICON_SIZE}
        iconColor="textOnColor"
      />
      <Text textId="label.automatic" variant="textBodySmallBold" color="textOnColor" />
    </Box>
  );
}

export default memo(NoteGroupAutomationChip);
