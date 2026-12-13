import React from 'react';

import Box from 'components/core/Box';
import Card from 'components/core/Card';
import Text from 'components/core/Text';

import formatNoteDate from 'helpers/formatNoteDate';

import { TSourceDetailStatsProps } from '../SourceDetail.types';

function SourceDetailStats({ source }: TSourceDetailStatsProps) {
  return (
    <Card flexDirection="row" gap="m">
      <Box flex={1}>
        <Text textId="label.notes" variant="textBodySmall" color="textTertiary" />
        <Text variant="titleSection">{source.noteCount}</Text>
      </Box>
      <Box flex={1}>
        <Text textId="label.lastNote" variant="textBodySmall" color="textTertiary" />
        <Text variant="titleSection" numberOfLines={1}>
          {formatNoteDate(source.lastActivityAt)}
        </Text>
      </Box>
    </Card>
  );
}

export default SourceDetailStats;
