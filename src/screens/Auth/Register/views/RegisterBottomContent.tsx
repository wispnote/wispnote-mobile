import React from 'react';
import { useNavigation } from '@react-navigation/native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import TextLink from 'components/core/TextLink';
import GoogleSignInSection from 'components/GoogleSignInSection';

import useGoogleSignIn from 'hooks/useGoogleSignIn';

function RegisterBottomContent() {
  const navigation = useNavigation();
  const {
    isGoogleSignInAvailable,
    handleGoogleSignInPressed,
    isGoogleSignInPending,
    googleErrorMessageId,
  } = useGoogleSignIn();

  return (
    <Box gap="l">
      <Box flexDirection="row" alignItems="center" gap="xs">
        <Text textId="screens.register.haveAccount" variant="textBodySub" color="textSecondary" />
        <TextLink
          labelId="button.signIn"
          onPress={() => navigation.goBack()}
          testID="registerSignInLink"
        />
      </Box>
      {isGoogleSignInAvailable && (
        <GoogleSignInSection
          onPress={handleGoogleSignInPressed}
          loading={isGoogleSignInPending}
          errorMessageId={googleErrorMessageId}
        />
      )}
    </Box>
  );
}

export default RegisterBottomContent;
