import React, { memo } from 'react';

import { GoogleIcon } from 'components/BrandIcons';
import Box from 'components/core/Box';
import Button from 'components/core/Button';
import FormErrorLabel from 'components/core/FormErrorLabel';

import { TSocialSignInSectionProps } from './SocialSignInSection.types';
import AppleSignInButton from './views/AppleSignInButton';
import SocialSignInDivider from './views/SocialSignInDivider';

function SocialSignInSection({
  isAppleAvailable,
  onApplePress,
  appleLoading,
  isGoogleAvailable,
  onGooglePress,
  googleLoading,
  errorMessageId,
}: TSocialSignInSectionProps) {
  return (
    <Box gap="m">
      <SocialSignInDivider />
      {isAppleAvailable && <AppleSignInButton onPress={onApplePress} loading={appleLoading} />}
      {isGoogleAvailable && (
        <Button
          labelId="button.continueWithGoogle"
          variant="secondary"
          leftIcon={GoogleIcon}
          loading={googleLoading}
          onPress={onGooglePress}
          testID="googleSignInButton"
        />
      )}
      {errorMessageId && <FormErrorLabel textId={errorMessageId} mt="none" />}
    </Box>
  );
}

export default memo(SocialSignInSection);
