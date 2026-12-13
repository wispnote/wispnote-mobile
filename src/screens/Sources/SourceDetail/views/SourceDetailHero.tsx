import React from 'react';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { getIconBySourceKind } from 'enums/SourceKind';
import getSourceTitle from 'helpers/getSourceTitle';

import { getSourceSubtitle } from '../SourceDetail.helpers';
import { TSourceDetailHeroProps } from '../SourceDetail.types';

function SourceDetailHero({ source }: TSourceDetailHeroProps) {
  const subtitle = getSourceSubtitle(source);

  return (
    <Box alignItems="center" gap="s" px="m" pt="s">
      <Avatar
        size="large"
        icon={getIconBySourceKind(source.kind)}
        iconColor="textSecondary"
        backgroundColor="backgroundTertiary"
        borderColor="transparent"
      />
      <Text variant="titleSubsection" textAlign="center" numberOfLines={2}>
        {getSourceTitle(source)}
      </Text>
      {!!subtitle && (
        <Text variant="textBodySub" color="textTertiary" textAlign="center" numberOfLines={1}>
          {subtitle}
        </Text>
      )}
    </Box>
  );
}

export default SourceDetailHero;
