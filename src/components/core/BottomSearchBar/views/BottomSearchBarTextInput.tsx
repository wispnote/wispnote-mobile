import React from 'react';
import { Pressable, StyleSheet, TextInput } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useTranslation } from 'react-i18next';

import GlassView from 'components/core/GlassView';
import { SearchMdIcon } from 'components/Icons';

import spacing from 'theme/spacing';
import { TTheme } from 'theme/theme.types';

import {
  BOTTOM_SEARCH_BAR_FONT_SIZE,
  BOTTOM_SEARCH_BAR_ICON_SIZE,
  BOTTOM_SEARCH_BAR_INPUT_HEIGHT,
} from '../BottomSearchBar.constants';
import { TBottomSearchBarTextInputProps } from '../BottomSearchBar.types';

function BottomSearchBarTextInput({
  value,
  onChangeText,
  inputRef,
  placeholderId,
}: TBottomSearchBarTextInputProps) {
  const { colors } = useTheme<TTheme>();
  const { t } = useTranslation();

  function handlePress() {
    inputRef.current?.focus();
  }

  return (
    <Pressable style={styles.pressable} onPress={handlePress}>
      <GlassView
        height={BOTTOM_SEARCH_BAR_INPUT_HEIGHT}
        borderRadius={BOTTOM_SEARCH_BAR_INPUT_HEIGHT / 2}
        flexDirection="row"
        alignItems="center"
        gap="s"
        paddingLeft="m"
        fallbackTintColor="backgroundElevated"
        isInteractive>
        <SearchMdIcon
          width={BOTTOM_SEARCH_BAR_ICON_SIZE}
          height={BOTTOM_SEARCH_BAR_ICON_SIZE}
          iconColor="textTertiary"
        />
        <TextInput
          ref={inputRef}
          style={[styles.input, { color: colors.textPrimary }]}
          placeholder={t(placeholderId)}
          placeholderTextColor={colors.textTertiary}
          selectionColor={colors.accent}
          value={value}
          onChangeText={onChangeText}
          autoComplete="off"
          autoCorrect={false}
          returnKeyType="search"
          testID="bottomSearchBarTextInput"
        />
      </GlassView>
    </Pressable>
  );
}

export default BottomSearchBarTextInput;

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
  },
  input: {
    flex: 1,
    height: BOTTOM_SEARCH_BAR_INPUT_HEIGHT,
    fontSize: BOTTOM_SEARCH_BAR_FONT_SIZE,
    paddingVertical: 0,
    paddingRight: spacing.m,
  },
});
