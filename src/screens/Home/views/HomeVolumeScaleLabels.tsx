import React from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import {
  VOLUME_PLOT_HEIGHT,
  VOLUME_SCALE_LABEL_HEIGHT,
  VOLUME_SCALE_LABEL_WIDTH,
} from '../Home.constants';
import { THomeVolumeScaleLabelsProps } from '../Home.types';

function HomeVolumeScaleLabels({ scaleSteps }: THomeVolumeScaleLabelsProps) {
  return (
    <Box height={VOLUME_PLOT_HEIGHT} width={VOLUME_SCALE_LABEL_WIDTH}>
      {scaleSteps.map((step) => (
        <Box
          key={step.key}
          position="absolute"
          left={0}
          right={0}
          top={(1 - step.ratio) * VOLUME_PLOT_HEIGHT - VOLUME_SCALE_LABEL_HEIGHT / 2}>
          <Text variant="textBodySmall" color="textTertiary" textAlign="right" numberOfLines={1}>
            {step.label}
          </Text>
        </Box>
      ))}
    </Box>
  );
}

export default HomeVolumeScaleLabels;
