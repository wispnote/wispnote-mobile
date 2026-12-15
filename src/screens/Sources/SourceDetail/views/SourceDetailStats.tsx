import React from 'react';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import Card from 'components/core/Card';
import Text from 'components/core/Text';

import formatNoteDate from 'helpers/formatNoteDate';

import { TSourceDetailStatsProps } from '../SourceDetail.types';

function SourceDetailStats({ source }: TSourceDetailStatsProps) {
  const { t } = useTranslation();

  return (
    <Card flexDirection="row" gap="m">
      <Box flex={1}>
        <Text textId="label.notes" variant="textBodySmall" color="textTertiary" />
        <Text variant="titleSection">{source.noteCount}</Text>
      </Box>
      <Box flex={1}>
        <Text textId="label.lastNote" variant="textBodySmall" color="textTertiary" />
        <Text variant="titleSection" numberOfLines={1}>
          {formatNoteDate({ isoDate: source.lastActivityAt, t })}
        </Text>
      </Box>
    </Card>
  );
}

export default SourceDetailStats;
