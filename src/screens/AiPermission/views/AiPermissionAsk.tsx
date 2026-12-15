import React from 'react';
import Animated, { ZoomIn } from 'react-native-reanimated';

import Box from 'components/core/Box';
import { SparklesIcon } from 'components/Icons';

import { ASK_ICON_BOX_SIZE, ASK_ICON_SIZE } from '../AiPermission.constants';

function AiPermissionAsk() {
  return (
    <Animated.View entering={ZoomIn.springify()}>
      <Box
        width={ASK_ICON_BOX_SIZE}
        height={ASK_ICON_BOX_SIZE}
        borderRadius={ASK_ICON_BOX_SIZE / 2}
        alignItems="center"
        justifyContent="center"
        backgroundColor="backgroundSecondaryActive">
        <SparklesIcon width={ASK_ICON_SIZE} height={ASK_ICON_SIZE} iconColor="textLink" />
      </Box>
    </Animated.View>
  );
}

export default AiPermissionAsk;
