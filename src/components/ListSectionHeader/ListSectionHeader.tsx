import React, { memo } from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { TListSectionHeaderProps } from './ListSectionHeader.types';

function ListSectionHeader({ labelId, countLabel, isFirst }: TListSectionHeaderProps) {
  return (
    <Box
      flexDirection="row"
      alignItems="baseline"
      justifyContent="space-between"
      px="xs"
      pt={isFirst ? 'none' : 'm'}
      pb="s">
      <Text textId={labelId} variant="textBodyBold" />
      {countLabel && (
        <Text variant="textBodySmall" color="textTertiary">
          {countLabel}
        </Text>
      )}
    </Box>
  );
}

export default memo(ListSectionHeader);
