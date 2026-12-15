import React from 'react';

import Box from 'components/core/Box';

import { AI_PERMISSION_SLIDES, LAST_SLIDE_INDEX } from '../AiPermission.constants';
import { TAiPermissionProgressProps } from '../AiPermission.types';
import AiPermissionProgressBar from './AiPermissionProgressBar';

function AiPermissionProgress({ activeIndex, onFinish }: TAiPermissionProgressProps) {
  return (
    <Box flexDirection="row" gap="xs" px="m">
      {AI_PERMISSION_SLIDES.map(({ visual }, index) => (
        <AiPermissionProgressBar
          key={visual}
          isFilled={index < activeIndex || activeIndex === LAST_SLIDE_INDEX}
          isActive={index === activeIndex}
          onFinish={onFinish}
        />
      ))}
    </Box>
  );
}

export default AiPermissionProgress;
