import React from 'react';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { TNotesSectionHeaderProps } from '../Notes.types';

function NotesSectionHeader({ labelId, count, isFirst }: TNotesSectionHeaderProps) {
  const { t } = useTranslation();

  return (
    <Box
      flexDirection="row"
      alignItems="baseline"
      justifyContent="space-between"
      px="xs"
      pt={isFirst ? 'none' : 'm'}
      pb="s">
      <Text textId={labelId} variant="textBodyBold" />
      {count !== undefined && (
        <Text variant="textBodySmall" color="textTertiary">
          {t('label.noteCount', { count })}
        </Text>
      )}
    </Box>
  );
}

export default NotesSectionHeader;
