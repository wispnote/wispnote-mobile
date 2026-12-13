import React, { memo, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';
import { KeyboardStickyView } from 'react-native-keyboard-controller';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import IconButton from 'components/core/IconButton';
import { XCloseIcon } from 'components/Icons';

import spacing from 'theme/spacing';

import { TBottomSearchBarInputRef, TBottomSearchBarProps } from './BottomSearchBar.types';
import BottomSearchBarTextInput from './views/BottomSearchBarTextInput';

function BottomSearchBar({
  placeholderId,
  onSearch,
  onClear,
  leftButton,
  bottomOffset = 0,
  keyboardOffset = 0,
}: TBottomSearchBarProps) {
  const { t } = useTranslation();
  const [value, setValue] = useState('');
  const inputRef = useRef<TBottomSearchBarInputRef | null>(null);

  function handleChangeText(text: string) {
    setValue(text);
    onSearch(text);
  }

  function handleClear() {
    setValue('');
    onClear();
    inputRef.current?.blur();
  }

  return (
    <KeyboardStickyView
      offset={{ closed: 0, opened: keyboardOffset }}
      style={[styles.container, { paddingBottom: spacing.m + bottomOffset }]}>
      <Box flexDirection="row" alignItems="center" gap="s">
        {leftButton && (
          <IconButton
            variant="glass"
            icon={leftButton.icon}
            glassTintColor={leftButton.isActive ? 'accent' : undefined}
            disabled={leftButton.disabled}
            onPress={leftButton.onPress}
            accessibilityLabel={t(leftButton.accessibilityLabelId)}
            accessibilityState={{ selected: !!leftButton.isActive }}
            testID="bottomSearchBarLeftButton"
          />
        )}
        <BottomSearchBarTextInput
          value={value}
          onChangeText={handleChangeText}
          inputRef={inputRef}
          placeholderId={placeholderId}
        />
        {!!value && (
          <IconButton
            variant="glass"
            icon={XCloseIcon}
            onPress={handleClear}
            accessibilityLabel={t('label.clear')}
            testID="bottomSearchBarClearButton"
          />
        )}
      </Box>
    </KeyboardStickyView>
  );
}

export default memo(BottomSearchBar);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: spacing.s,
    paddingHorizontal: spacing.m,
  },
});
