import React, { memo } from 'react';

import { GoogleIcon } from 'components/BrandIcons';
import Box from 'components/core/Box';
import Button from 'components/core/Button';
import FormErrorLabel from 'components/core/FormErrorLabel';

import { TGoogleSignInSectionProps } from './GoogleSignInSection.types';
import GoogleSignInDivider from './views/GoogleSignInDivider';

function GoogleSignInSection({ onPress, loading, errorMessageId }: TGoogleSignInSectionProps) {
  return (
    <Box gap="m">
      <GoogleSignInDivider />
      <Button
        labelId="button.continueWithGoogle"
        variant="secondary"
        leftIcon={GoogleIcon}
        loading={loading}
        onPress={onPress}
        testID="googleSignInButton"
      />
      {errorMessageId && <FormErrorLabel textId={errorMessageId} mt="none" />}
    </Box>
  );
}

export default memo(GoogleSignInSection);
