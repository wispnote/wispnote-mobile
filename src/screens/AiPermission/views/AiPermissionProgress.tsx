import React from 'react';

import Box from 'components/core/Box';

import { AI_PERMISSION_SLIDES, LAST_SLIDE_INDEX } from '../AiPermission.constants';
import { getProgressState } from '../AiPermission.helpers';
import { TAiPermissionProgressProps } from '../AiPermission.types';
import AiPermissionProgressBar from './AiPermissionProgressBar';

function AiPermissionProgress({ activeIndex }: TAiPermissionProgressProps) {
  return (
    <Box flexDirection="row" gap="xs" px="m">
      {AI_PERMISSION_SLIDES.map(({ visual }, index) => (
        <AiPermissionProgressBar
          key={visual}
          state={getProgressState(index, activeIndex)}
          isLast={index === LAST_SLIDE_INDEX}
        />
      ))}
    </Box>
  );
}

export default AiPermissionProgress;
