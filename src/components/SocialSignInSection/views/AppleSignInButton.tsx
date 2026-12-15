import React from 'react';
import { StyleSheet } from 'react-native';
import {
  AppleAuthenticationButton,
  AppleAuthenticationButtonType,
} from 'expo-apple-authentication';

import Box from 'components/core/Box';

import { useThemeContext } from 'context/ThemeProvider';

import {
  APPLE_BUTTON_CORNER_RADIUS,
  APPLE_BUTTON_HEIGHT,
  APPLE_BUTTON_LOADING_OPACITY,
  APPLE_BUTTON_STYLE_MAP,
} from '../SocialSignInSection.constants';
import { TAppleSignInButtonProps } from '../SocialSignInSection.types';

function AppleSignInButton({ onPress, loading }: TAppleSignInButtonProps) {
  const { themeState } = useThemeContext();

  return (
    <Box
      opacity={loading ? APPLE_BUTTON_LOADING_OPACITY : 1}
      pointerEvents={loading ? 'none' : 'auto'}
      testID="appleSignInButton">
      <AppleAuthenticationButton
        buttonType={AppleAuthenticationButtonType.CONTINUE}
        buttonStyle={APPLE_BUTTON_STYLE_MAP[themeState.activeTheme]}
        cornerRadius={APPLE_BUTTON_CORNER_RADIUS}
        style={styles.button}
        onPress={onPress}
      />
    </Box>
  );
}

export default AppleSignInButton;

const styles = StyleSheet.create({
  button: {
    width: '100%',
    height: APPLE_BUTTON_HEIGHT,
  },
});
