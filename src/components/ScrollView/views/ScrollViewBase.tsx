import React from 'react';
import { ScrollView as NativeScrollView, StyleSheet } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useHeaderHeight } from '@react-navigation/elements';
import { useTheme } from '@shopify/restyle';

import { IS_ANDROID } from 'constants/platform';
import spacing from 'theme/spacing';
import { TTheme } from 'theme/theme.types';

import {
  SCROLL_VIEW_DEFAULT_BACKGROUND,
  SCROLL_VIEW_DEFAULT_INSET_BEHAVIOR,
} from '../ScrollView.constants';
import { TScrollViewBaseProps } from '../ScrollView.types';

function ScrollViewBase({
  children,
  backgroundColor = SCROLL_VIEW_DEFAULT_BACKGROUND,
  contentInsetAdjustmentBehavior = SCROLL_VIEW_DEFAULT_INSET_BEHAVIOR,
  paddingHorizontal = 'm',
  paddingTop = 'm',
  keyboardAware = false,
  navigationOffsetActivated = true,
  contentStyle,
  ...rest
}: TScrollViewBaseProps) {
  const { colors } = useTheme<TTheme>();
  const headerHeight = useHeaderHeight();
  const ScrollComponent = keyboardAware ? KeyboardAwareScrollView : NativeScrollView;

  const navigationOffset = IS_ANDROID && navigationOffsetActivated ? headerHeight : 0;
  const contentPaddingTop =
    Number(StyleSheet.flatten([{ paddingTop: spacing[paddingTop] }, contentStyle])?.paddingTop) ||
    0;

  return (
    <ScrollComponent
      testID="scrollView"
      style={[styles.container, { backgroundColor: colors[backgroundColor] }]}
      contentContainerStyle={[
        styles.content,
        { paddingHorizontal: spacing[paddingHorizontal] },
        contentStyle,
        { paddingTop: contentPaddingTop + navigationOffset },
      ]}
      {...rest}
      contentInsetAdjustmentBehavior={contentInsetAdjustmentBehavior}>
      {children}
    </ScrollComponent>
  );
}

export default ScrollViewBase;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
});
