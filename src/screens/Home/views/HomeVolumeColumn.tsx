import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';

import { VOLUME_DIM_OPACITY } from '../Home.constants';
import { THomeVolumeColumnProps } from '../Home.types';
import HomeVolumeBar from './HomeVolumeBar';

function HomeVolumeColumn({
  column,
  index,
  scaleMax,
  isSelected,
  isDimmed,
  onSelect,
}: THomeVolumeColumnProps) {
  const { t } = useTranslation();

  function handlePress() {
    onSelect(index);
  }

  return (
    <Pressable
      style={styles.column}
      accessibilityRole="button"
      accessibilityLabel={t(column.labelId)}
      accessibilityState={{ selected: isSelected }}
      onPress={handlePress}
      testID={`homeVolumeColumn-${column.dayOfWeek}`}>
      <Box flex={1} alignItems="center" opacity={isDimmed ? VOLUME_DIM_OPACITY : 1}>
        <HomeVolumeBar
          value={column.average}
          scaleMax={scaleMax}
          color="backgroundSecondaryActive"
        />
        {column.current !== undefined && (
          <HomeVolumeBar
            value={column.current}
            scaleMax={scaleMax}
            color={column.isToday ? 'accent' : 'textPrimary'}
          />
        )}
      </Box>
    </Pressable>
  );
}

export default HomeVolumeColumn;

const styles = StyleSheet.create({
  column: {
    flex: 1,
  },
});
