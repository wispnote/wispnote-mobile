import React from 'react';
import { TextInput as NativeTextInput, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useTranslation } from 'react-i18next';

import Card from 'components/core/Card';
import Text from 'components/core/Text';

import { TTheme } from 'theme/theme.types';

import {
  USER_NOTE_FONT_SIZE,
  USER_NOTE_LINE_HEIGHT,
  USER_NOTE_MAX_LENGTH,
  USER_NOTE_MIN_HEIGHT,
} from '../NoteDetail.constants';
import { TNoteDetailUserNoteProps } from '../NoteDetail.types';

function NoteDetailUserNote({ value, onChangeText, onBlur }: TNoteDetailUserNoteProps) {
  const { colors } = useTheme<TTheme>();
  const { t } = useTranslation();

  return (
    <Card gap="xs">
      <Text textId="screens.noteDetail.userNote" variant="textBodySmall" color="textTertiary" />
      <NativeTextInput
        style={[styles.input, { color: colors.textPrimary }]}
        value={value}
        multiline
        scrollEnabled={false}
        maxLength={USER_NOTE_MAX_LENGTH}
        placeholder={t('placeholder.addNote')}
        placeholderTextColor={colors.textTertiary}
        selectionColor={colors.textSecondary}
        accessibilityLabel={t('screens.noteDetail.userNote')}
        onChangeText={onChangeText}
        onBlur={onBlur}
        testID="noteDetailUserNoteInput"
      />
    </Card>
  );
}

export default NoteDetailUserNote;

const styles = StyleSheet.create({
  input: {
    minHeight: USER_NOTE_MIN_HEIGHT,
    padding: 0,
    fontSize: USER_NOTE_FONT_SIZE,
    lineHeight: USER_NOTE_LINE_HEIGHT,
    textAlignVertical: 'top',
  },
});
