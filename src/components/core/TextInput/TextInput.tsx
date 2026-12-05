import React, { useState } from 'react';
import { TextInput as NativeTextInput, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import spacing from 'theme/spacing';
import { TTheme } from 'theme/theme.types';

import {
  TEXT_INPUT_BORDER_RADIUS,
  TEXT_INPUT_FONT_SIZE,
  TEXT_INPUT_HEIGHT,
} from './TextInput.constants';
import { getTextInputBorderColor } from './TextInput.helpers';
import { TTextInputProps } from './TextInput.types';

function TextInput({
  ref,
  labelId,
  placeholderId,
  hasError = false,
  onFocus,
  onBlur,
  ...rest
}: TTextInputProps) {
  const { colors } = useTheme<TTheme>();
  const { t } = useTranslation();
  const [isFocused, setIsFocused] = useState(false);

  function handleFocus(event: Parameters<NonNullable<TTextInputProps['onFocus']>>[0]) {
    setIsFocused(true);
    onFocus?.(event);
  }

  function handleBlur(event: Parameters<NonNullable<TTextInputProps['onBlur']>>[0]) {
    setIsFocused(false);
    onBlur?.(event);
  }

  return (
    <Box>
      <Text textId={labelId} variant="textBodySubBold" color="textSecondary" mb="xs" />
      <Box
        height={TEXT_INPUT_HEIGHT}
        borderRadius={TEXT_INPUT_BORDER_RADIUS}
        borderWidth={1}
        borderColor={getTextInputBorderColor({ hasError, isFocused })}
        backgroundColor="backgroundElevated"
        justifyContent="center">
        <NativeTextInput
          ref={ref}
          style={[styles.input, { color: colors.textPrimary }]}
          placeholder={placeholderId ? t(placeholderId) : undefined}
          placeholderTextColor={colors.textTertiary}
          selectionColor={colors.textSecondary}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />
      </Box>
    </Box>
  );
}

export default TextInput;

const styles = StyleSheet.create({
  input: {
    flex: 1,
    paddingHorizontal: spacing.m,
    fontSize: TEXT_INPUT_FONT_SIZE,
  },
});
