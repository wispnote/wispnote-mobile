import React from 'react';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { THomeHeroProps } from '../Home.types';

function HomeHero({ monthNoteCount }: THomeHeroProps) {
  const { t } = useTranslation();

  return (
    <Box px="xs" py="s" gap="xs">
      <Text textId="screens.home.savedThisMonth" variant="textBodySub" color="textSecondary" />
      <Text variant="titleHero" numberOfLines={1} testID="homeHeroCount">
        {t('label.noteCount', { count: monthNoteCount })}
      </Text>
    </Box>
  );
}

export default HomeHero;
