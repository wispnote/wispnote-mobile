import React from 'react';
import { ScrollView as NativeScrollView, StyleSheet } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useTheme } from '@shopify/restyle';

import spacing from 'theme/spacing';
import { TTheme } from 'theme/theme.types';

import { TScrollViewProps } from './ScrollView.types';

function ScrollView({
  children,
  backgroundColor = 'backgroundPrimary',
  paddingHorizontal = 'm',
  paddingTop = 'm',
  keyboardAware = false,
  contentStyle,
  ...rest
}: TScrollViewProps) {
  const { colors } = useTheme<TTheme>();
  const ScrollComponent = keyboardAware ? KeyboardAwareScrollView : NativeScrollView;

  return (
    <ScrollComponent
      style={[styles.container, { backgroundColor: colors[backgroundColor] }]}
      contentContainerStyle={[
        styles.content,
        { paddingHorizontal: spacing[paddingHorizontal], paddingTop: spacing[paddingTop] },
        contentStyle,
      ]}
      {...rest}>
      {children}
    </ScrollComponent>
  );
}

export default ScrollView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
});
