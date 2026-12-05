import React, { memo } from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { TListEmptyContentProps } from './ListEmptyContent.types';

function ListEmptyContent({ titleId, descriptionId }: TListEmptyContentProps) {
  return (
    <Box flex={1} alignItems="center" justifyContent="center" px="l" gap="s">
      <Text textId={titleId} variant="titleSubsection" textAlign="center" />
      {descriptionId && (
        <Text
          textId={descriptionId}
          variant="textBodySub"
          color="textSecondary"
          textAlign="center"
        />
      )}
    </Box>
  );
}

export default memo(ListEmptyContent);
