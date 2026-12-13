import React, { useCallback } from 'react';
import { StyleSheet } from 'react-native';
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import { useTheme } from '@shopify/restyle';

import { TTheme } from 'theme/theme.types';

import {
  BOTTOM_SHEET_BACKDROP_OPACITY,
  BOTTOM_SHEET_HANDLE_WIDTH,
  BOTTOM_SHEET_MODAL_RADIUS,
} from './BottomSheetModalBase.constants';
import { TBottomSheetModalBaseProps } from './BottomSheetModalBase.types';

function BottomSheetModalBase({
  ref,
  children,
  backdropClosable = true,
  style,
  ...rest
}: TBottomSheetModalBaseProps) {
  const { colors } = useTheme<TTheme>();

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={BOTTOM_SHEET_BACKDROP_OPACITY}
        pressBehavior={backdropClosable ? 'close' : 'none'}
      />
    ),
    [backdropClosable]
  );

  return (
    <BottomSheetModal
      ref={ref}
      enableDynamicSizing
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
      backgroundStyle={[styles.background, { backgroundColor: colors.backgroundPrimary }]}
      handleIndicatorStyle={[styles.handle, { backgroundColor: colors.borderOutline }]}
      backdropComponent={renderBackdrop}
      style={style}
      {...rest}>
      <BottomSheetScrollView alwaysBounceVertical={false} showsVerticalScrollIndicator={false}>
        {children}
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
}

export default BottomSheetModalBase;

const styles = StyleSheet.create({
  background: {
    borderRadius: BOTTOM_SHEET_MODAL_RADIUS,
  },
  handle: {
    width: BOTTOM_SHEET_HANDLE_WIDTH,
  },
});
