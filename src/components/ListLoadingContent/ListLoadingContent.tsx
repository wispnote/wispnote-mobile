import React from 'react';

import ActivityIndicator from 'components/core/ActivityIndicator';
import Box from 'components/core/Box';

function ListLoadingContent() {
  return (
    <Box flex={1} alignItems="center" justifyContent="center" testID="listLoadingContent">
      <ActivityIndicator />
    </Box>
  );
}

export default ListLoadingContent;
