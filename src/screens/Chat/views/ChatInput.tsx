import React, { ComponentRef, memo, useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import IconButton from 'components/core/IconButton';
import { ArrowUpIcon } from 'components/Icons';

import spacing from 'theme/spacing';
import { TTheme } from 'theme/theme.types';

import {
  INPUT_BORDER_RADIUS,
  INPUT_FONT_SIZE,
  INPUT_LINE_HEIGHT,
  INPUT_MAX_HEIGHT,
  INPUT_MIN_HEIGHT,
} from '../Chat.constants';
import { TChatInputProps } from '../Chat.types';

function ChatInput({ onSend, sharedText, onSharedTextApplied }: TChatInputProps) {
  const { colors } = useTheme<TTheme>();
  const { t } = useTranslation();
  const { bottom: bottomInset } = useSafeAreaInsets();
  const [text, setText] = useState('');
  const [appliedSharedText, setAppliedSharedText] = useState<string>();
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const canSend = text.trim().length > 0;

  // Shared content is added to whatever is already typed, never replacing it. State is adjusted
  // during render when the prop changes, so the text is right on the first paint.
  if (sharedText !== appliedSharedText) {
    setAppliedSharedText(sharedText);

    if (sharedText) {
      setText(text.trim() ? `${text}\n${sharedText}` : sharedText);
    }
  }

  useEffect(() => {
    if (sharedText) {
      inputRef.current?.focus();
      onSharedTextApplied?.();
    }
  }, [sharedText]);

  function handleSendPress() {
    onSend(text);
    setText('');
  }

  return (
    <Box
      flexDirection="row"
      alignItems="flex-end"
      gap="s"
      px="sm"
      pt="s"
      backgroundColor="backgroundPrimary"
      style={{ paddingBottom: bottomInset + spacing.s }}>
      <Box
        flex={1}
        minHeight={INPUT_MIN_HEIGHT}
        maxHeight={INPUT_MAX_HEIGHT}
        justifyContent="center"
        borderRadius={INPUT_BORDER_RADIUS}
        borderWidth={1}
        borderColor="borderOutline"
        backgroundColor="backgroundElevated">
        <TextInput
          ref={inputRef}
          style={[styles.input, { color: colors.textPrimary }]}
          value={text}
          onChangeText={setText}
          placeholder={t('placeholder.chatMessage')}
          placeholderTextColor={colors.textTertiary}
          selectionColor={colors.textSecondary}
          multiline
          testID="chatInput"
        />
      </Box>
      <IconButton
        icon={ArrowUpIcon}
        variant="primary"
        disabled={!canSend}
        onPress={handleSendPress}
        accessibilityLabel={t('button.send')}
        testID="chatSendButton"
      />
    </Box>
  );
}

export default memo(ChatInput);

const styles = StyleSheet.create({
  input: {
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.s,
    fontSize: INPUT_FONT_SIZE,
    lineHeight: INPUT_LINE_HEIGHT,
  },
});
