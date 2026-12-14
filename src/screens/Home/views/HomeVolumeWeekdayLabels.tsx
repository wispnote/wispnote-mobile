import React from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { THomeVolumeWeekdayLabelsProps } from '../Home.types';

function HomeVolumeWeekdayLabels({ columns, selectedIndex }: THomeVolumeWeekdayLabelsProps) {
  const hasSelection = selectedIndex >= 0;

  return (
    <Box flexDirection="row" mt="s">
      {columns.map((column, index) => {
        const isEmphasized = hasSelection ? index === selectedIndex : column.isToday;

        return (
          <Box key={column.dayOfWeek} flex={1} alignItems="center">
            <Text
              textId={column.labelId}
              variant={isEmphasized ? 'textBodySmallBold' : 'textBodySmall'}
              color={isEmphasized ? 'textPrimary' : 'textTertiary'}
              numberOfLines={1}
            />
          </Box>
        );
      })}
    </Box>
  );
}

export default HomeVolumeWeekdayLabels;
