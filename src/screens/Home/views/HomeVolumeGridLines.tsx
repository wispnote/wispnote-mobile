import React from 'react';
import { Line } from 'react-native-svg';
import { useTheme } from '@shopify/restyle';

import Box from 'components/core/Box';
import Svg from 'components/Svg';

import { TTheme } from 'theme/theme.types';

import { VOLUME_GRID_DASH, VOLUME_GRID_LINE_WIDTH, VOLUME_PLOT_HEIGHT } from '../Home.constants';
import { THomeVolumeGridLinesProps } from '../Home.types';

function HomeVolumeGridLines({ scaleSteps }: THomeVolumeGridLinesProps) {
  const { colors } = useTheme<TTheme>();

  return (
    <>
      {scaleSteps.map((step) => (
        <Box
          key={step.key}
          position="absolute"
          left={0}
          right={0}
          top={(1 - step.ratio) * VOLUME_PLOT_HEIGHT}
          height={VOLUME_GRID_LINE_WIDTH}>
          <Svg width="100%" height={VOLUME_GRID_LINE_WIDTH}>
            <Line
              x1="0"
              y1="0"
              x2="100%"
              y2="0"
              stroke={colors.borderOutline}
              strokeWidth={VOLUME_GRID_LINE_WIDTH}
              strokeDasharray={VOLUME_GRID_DASH}
            />
          </Svg>
        </Box>
      ))}
    </>
  );
}

export default HomeVolumeGridLines;
