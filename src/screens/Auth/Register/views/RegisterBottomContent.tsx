import React from 'react';
import { useNavigation } from '@react-navigation/native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import TextLink from 'components/core/TextLink';
import SocialSignInSection from 'components/SocialSignInSection';

import useAppleSignIn from 'hooks/useAppleSignIn';
import useGoogleSignIn from 'hooks/useGoogleSignIn';

function RegisterBottomContent() {
  const navigation = useNavigation();
  const {
    isGoogleSignInAvailable,
    handleGoogleSignInPressed,
    isGoogleSignInPending,
    googleErrorMessageId,
  } = useGoogleSignIn();
  const {
    isAppleSignInAvailable,
    handleAppleSignInPressed,
    isAppleSignInPending,
    appleErrorMessageId,
  } = useAppleSignIn();

  return (
    <Box gap="l">
      <Box flexDirection="row" alignItems="center" gap="xs">
        <Text textId="screens.register.haveAccount" variant="textBodySub" color="textSecondary" />
        <TextLink
          labelId="button.signIn"
          onPress={() => navigation.goBack()}
          bottomOutline
          autoHeight={false}
          testID="registerSignInLink"
        />
      </Box>
      {(isAppleSignInAvailable || isGoogleSignInAvailable) && (
        <SocialSignInSection
          isAppleAvailable={isAppleSignInAvailable}
          onApplePress={handleAppleSignInPressed}
          appleLoading={isAppleSignInPending}
          isGoogleAvailable={isGoogleSignInAvailable}
          onGooglePress={handleGoogleSignInPressed}
          googleLoading={isGoogleSignInPending}
          errorMessageId={appleErrorMessageId ?? googleErrorMessageId}
        />
      )}
    </Box>
  );
}

export default RegisterBottomContent;
