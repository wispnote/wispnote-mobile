import React, { useState } from 'react';
import { TextInput as NativeTextInput, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import {
  TEXT_INPUT_BORDER_RADIUS,
  TEXT_INPUT_FONT_SIZE,
} from 'components/core/TextInput/TextInput.constants';
import { getTextInputBorderColor } from 'components/core/TextInput/TextInput.helpers';
import spacing from 'theme/spacing';
import { TTheme } from 'theme/theme.types';

import {
  TEXT_AREA_INPUT_LINE_HEIGHT,
  TEXT_AREA_INPUT_MAX_HEIGHT,
  TEXT_AREA_INPUT_MIN_HEIGHT,
  TEXT_AREA_INPUT_PADDING_VERTICAL,
} from './TextAreaInput.constants';
import { TTextAreaInputProps } from './TextAreaInput.types';

function TextAreaInput({
  ref,
  labelId,
  placeholderId,
  hasError = false,
  value,
  maxLength,
  onFocus,
  onBlur,
  ...rest
}: TTextAreaInputProps) {
  const { colors } = useTheme<TTheme>();
  const { t } = useTranslation();
  const [isFocused, setIsFocused] = useState(false);

  function handleFocus(event: Parameters<NonNullable<TTextAreaInputProps['onFocus']>>[0]) {
    setIsFocused(true);
    onFocus?.(event);
  }

  function handleBlur(event: Parameters<NonNullable<TTextAreaInputProps['onBlur']>>[0]) {
    setIsFocused(false);
    onBlur?.(event);
  }

  return (
    <Box>
      <Text textId={labelId} variant="textBodySubBold" color="textSecondary" mb="xs" />
      <Box
        borderRadius={TEXT_INPUT_BORDER_RADIUS}
        borderWidth={1}
        borderColor={getTextInputBorderColor({ hasError, isFocused })}
        backgroundColor="backgroundElevated">
        <NativeTextInput
          ref={ref}
          style={[styles.input, { color: colors.textPrimary }]}
          multiline
          value={value}
          maxLength={maxLength}
          placeholder={placeholderId ? t(placeholderId) : undefined}
          placeholderTextColor={colors.textTertiary}
          selectionColor={colors.textSecondary}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />
      </Box>
      {maxLength !== undefined && (
        <Text mt="xs" pr="xs" variant="textBodySmall" color="textTertiary" textAlign="right">
          {`${value?.length ?? 0} / ${maxLength}`}
        </Text>
      )}
    </Box>
  );
}

export default TextAreaInput;

const styles = StyleSheet.create({
  input: {
    minHeight: TEXT_AREA_INPUT_MIN_HEIGHT,
    maxHeight: TEXT_AREA_INPUT_MAX_HEIGHT,
    paddingHorizontal: spacing.m,
    paddingVertical: TEXT_AREA_INPUT_PADDING_VERTICAL,
    fontSize: TEXT_INPUT_FONT_SIZE,
    lineHeight: TEXT_AREA_INPUT_LINE_HEIGHT,
    textAlignVertical: 'top',
  },
});
