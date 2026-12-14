import React from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { formatVolumeCount } from '../Home.helpers';
import { THomeVolumeStatProps } from '../Home.types';

function HomeVolumeStat({ labelId, value, color }: THomeVolumeStatProps) {
  return (
    <Box flex={1} gap="xxs">
      <Text textId={labelId} variant="textBodySub" color="textSecondary" numberOfLines={1} />
      <Text variant="titleSection" color={color} numberOfLines={1}>
        {formatVolumeCount(value)}
      </Text>
    </Box>
  );
}

export default HomeVolumeStat;
