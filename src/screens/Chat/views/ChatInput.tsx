import React, { ComponentRef, memo, useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import IconButton from 'components/core/IconButton';
import { ArrowUpIcon } from 'components/Icons';

import { splitTextAndUrl } from 'helpers/chatNote';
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
import ChatInputAttachment from './ChatInputAttachment';

function ChatInput({ onSend, sharedText, onSharedTextApplied }: TChatInputProps) {
  const { colors } = useTheme<TTheme>();
  const { t } = useTranslation();
  const { bottom: bottomInset } = useSafeAreaInsets();
  const [text, setText] = useState('');
  const [attachedUrl, setAttachedUrl] = useState<string>();
  const [appliedSharedText, setAppliedSharedText] = useState<string>();
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const canSend = text.trim().length > 0 || !!attachedUrl;

  if (sharedText !== appliedSharedText) {
    setAppliedSharedText(sharedText);

    if (sharedText) {
      const shared = splitTextAndUrl(sharedText);
      const canAttach = !!shared.url && !attachedUrl;

      setAttachedUrl(canAttach ? shared.url : attachedUrl);
      setText([text.trim(), canAttach ? shared.text : sharedText].filter(Boolean).join('\n'));
    }
  }

  useEffect(() => {
    if (sharedText) {
      inputRef.current?.focus();
      onSharedTextApplied?.();
    }
  }, [sharedText]);

  function handleSendPress() {
    onSend([attachedUrl, text.trim()].filter(Boolean).join('\n'));
    setText('');
    setAttachedUrl(undefined);
  }

  function handleAttachmentRemove() {
    setAttachedUrl(undefined);
  }

  return (
    <Box gap="s" px="sm" pt="s" style={{ paddingBottom: bottomInset + spacing.s }}>
      {attachedUrl && <ChatInputAttachment url={attachedUrl} onRemove={handleAttachmentRemove} />}
      <Box flexDirection="row" alignItems="flex-end" gap="s">
        <Box
          flex={1}
          minHeight={INPUT_MIN_HEIGHT}
          maxHeight={INPUT_MAX_HEIGHT}
          justifyContent="center"
          borderRadius={INPUT_BORDER_RADIUS}
          borderWidth={1}
          borderColor="borderDivider"
          backgroundColor="backgroundElevated">
          <TextInput
            ref={inputRef}
            style={[styles.input, { color: colors.textPrimary }]}
            value={text}
            onChangeText={setText}
            placeholder={t('placeholder.chatMessage')}
            placeholderTextColor={colors.textTertiary}
            selectionColor={colors.accent}
            multiline
            testID="chatInput"
          />
        </Box>
        <IconButton
          icon={ArrowUpIcon}
          variant="accent"
          disabled={!canSend}
          onPress={handleSendPress}
          accessibilityLabel={t('button.send')}
          testID="chatSendButton"
        />
      </Box>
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
