import React from 'react';

import Box from 'components/core/Box';

import { VOLUME_PLOT_HEIGHT } from '../Home.constants';
import { THomeVolumePlotProps } from '../Home.types';
import HomeVolumeColumn from './HomeVolumeColumn';
import HomeVolumeGridLines from './HomeVolumeGridLines';
import HomeVolumeScaleLabels from './HomeVolumeScaleLabels';
import HomeVolumeWeekdayLabels from './HomeVolumeWeekdayLabels';

function HomeVolumePlot({
  columns,
  scaleMax,
  scaleSteps,
  selectedIndex,
  onSelect,
}: THomeVolumePlotProps) {
  const hasSelection = selectedIndex >= 0;

  return (
    <Box flexDirection="row" gap="s">
      <Box flex={1}>
        <Box height={VOLUME_PLOT_HEIGHT}>
          <HomeVolumeGridLines scaleSteps={scaleSteps} />
          <Box position="absolute" left={0} right={0} top={0} bottom={0} flexDirection="row">
            {columns.map((column, index) => (
              <HomeVolumeColumn
                key={column.dayOfWeek}
                column={column}
                index={index}
                scaleMax={scaleMax}
                isSelected={index === selectedIndex}
                isDimmed={hasSelection && index !== selectedIndex}
                onSelect={onSelect}
              />
            ))}
          </Box>
        </Box>
        <HomeVolumeWeekdayLabels columns={columns} selectedIndex={selectedIndex} />
      </Box>
      <HomeVolumeScaleLabels scaleSteps={scaleSteps} />
    </Box>
  );
}

export default HomeVolumePlot;
