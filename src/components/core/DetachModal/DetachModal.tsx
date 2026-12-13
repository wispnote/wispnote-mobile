import React from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BottomSheetModalBase from 'components/core/BottomSheetModalBase';
import Box from 'components/core/Box';

import { DETACH_MODAL_SPACING } from './DetachModal.constants';
import { TDetachModalProps } from './DetachModal.types';

function DetachModal({
  ref,
  children,
  onDismiss,
  backdropClosable,
  contentPadding = 'l',
}: TDetachModalProps) {
  const { bottom, top } = useSafeAreaInsets();

  return (
    <BottomSheetModalBase
      ref={ref}
      detached
      bottomInset={bottom + DETACH_MODAL_SPACING}
      topInset={top}
      style={styles.container}
      onDismiss={onDismiss}
      backdropClosable={backdropClosable}>
      <Box p={contentPadding} pt="s">
        {children}
      </Box>
    </BottomSheetModalBase>
  );
}

export default DetachModal;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: DETACH_MODAL_SPACING,
  },
});
