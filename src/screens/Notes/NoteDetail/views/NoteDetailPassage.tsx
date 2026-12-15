import React from 'react';
import { StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import Card from 'components/core/Card';
import Text from 'components/core/Text';

import { getIconBySourceKind, getLabelIdBySourceKind } from 'enums/SourceKind';
import getSourceTitle from 'helpers/getSourceTitle';

import { getNoteSourceSubtitle } from '../NoteDetail.helpers';
import { TNoteDetailPassageProps } from '../NoteDetail.types';
import NoteDetailRow from './NoteDetailRow';

function NoteDetailPassage({ note, source, onSourcePress }: TNoteDetailPassageProps) {
  const { t } = useTranslation();
  const hasPassage = !!note.selectedText;

  function handleSourcePress() {
    if (source) {
      onSourcePress(source);
    }
  }

  return (
    <Card pt={hasPassage ? 'ml' : 'xs'} pb={source ? 'xs' : 'ml'}>
      {hasPassage && (
        <Text variant="textQuote" selectable testID="noteDetailPassage">
          {note.selectedText}
        </Text>
      )}
      {source && (
        <Box
          mt={hasPassage ? 'm' : 'none'}
          borderTopWidth={hasPassage ? StyleSheet.hairlineWidth : 0}
          borderColor="borderDivider">
          <NoteDetailRow
            icon={getIconBySourceKind(source.kind)}
            title={getSourceTitle(source)}
            subtitle={getNoteSourceSubtitle({
              note,
              sourceLabel: source.appName ?? t(getLabelIdBySourceKind(source.kind)),
              t,
            })}
            showChevron
            onPress={handleSourcePress}
            testID="noteDetailSourceRow"
          />
        </Box>
      )}
    </Card>
  );
}

export default NoteDetailPassage;
