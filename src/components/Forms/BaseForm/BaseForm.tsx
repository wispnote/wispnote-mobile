import React, { ReactElement } from 'react';
import { StyleSheet } from 'react-native';
import { KeyboardStickyView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Box from 'components/core/Box';
import Button from 'components/core/Button';
import ScrollView from 'components/ScrollView';

import spacing from 'theme/spacing';
import { TI18nId } from 'types/common';

import { KEYBOARD_BOTTOM_OFFSET } from './BaseForm.constants';
import { TBaseFormProps } from './BaseForm.types';

function BaseForm({
  children,
  onSubmit,
  submitButtonLabelId,
  submitButtonProps,
  scrollViewProps,
  buttonStickyContent,
  isSubmitButtonVisible = true,
}: TBaseFormProps): ReactElement {
  const { bottom: bottomInset } = useSafeAreaInsets();
  const bottomPadding = bottomInset + spacing.m;

  function handleSubmitPress() {
    onSubmit?.();
  }

  return (
    <Box
      flex={1}
      backgroundColor="backgroundPrimary"
      style={{ paddingBottom: isSubmitButtonVisible ? bottomPadding : 0 }}>
      <ScrollView
        keyboardAware
        bottomOffset={KEYBOARD_BOTTOM_OFFSET}
        keyboardShouldPersistTaps="always"
        keyboardDismissMode="interactive"
        showsVerticalScrollIndicator={false}
        {...scrollViewProps}>
        {children}
      </ScrollView>
      {isSubmitButtonVisible && (
        <KeyboardStickyView
          style={styles.stickyWrapper}
          offset={{ closed: 0, opened: bottomInset }}>
          {buttonStickyContent}
          <Button
            labelId={submitButtonLabelId as TI18nId}
            testID="formSubmitButton"
            {...submitButtonProps}
            onPress={handleSubmitPress}
          />
        </KeyboardStickyView>
      )}
    </Box>
  );
}

export default BaseForm;

const styles = StyleSheet.create({
  stickyWrapper: {
    paddingHorizontal: spacing.m,
    paddingTop: spacing.s,
  },
});
