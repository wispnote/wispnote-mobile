import React from 'react';

import ActivityIndicator from 'components/core/ActivityIndicator';
import Box from 'components/core/Box';

import { TMoreLoadingProps } from '../FlashList.types';

function MoreLoading({ moreLoading }: TMoreLoadingProps) {
  if (!moreLoading) {
    return <></>;
  }

  return (
    <Box p="m" alignItems="center" justifyContent="center">
      <ActivityIndicator />
    </Box>
  );
}

export default MoreLoading;
