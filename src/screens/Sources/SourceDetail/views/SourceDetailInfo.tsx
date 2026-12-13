import React from 'react';
import { StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import Card from 'components/core/Card';
import Text from 'components/core/Text';

import { INFO_ROW_MIN_HEIGHT } from '../SourceDetail.constants';
import { TSourceDetailInfoProps } from '../SourceDetail.types';

function SourceDetailInfo({ rows }: TSourceDetailInfoProps) {
  return (
    <Card py="xs">
      {rows.map((row, index) => (
        <Box
          key={row.labelId}
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between"
          gap="m"
          minHeight={INFO_ROW_MIN_HEIGHT}
          borderBottomWidth={index < rows.length - 1 ? StyleSheet.hairlineWidth : 0}
          borderColor="borderDivider">
          <Text textId={row.labelId} variant="textBodySub" color="textSecondary" />
          <Box flex={1}>
            <Text textAlign="right" numberOfLines={1}>
              {row.value}
            </Text>
          </Box>
        </Box>
      ))}
    </Card>
  );
}

export default SourceDetailInfo;
