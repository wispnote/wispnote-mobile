import React from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import TextLink from 'components/core/TextLink';

import { TVerifyEmailResendProps } from '../VerifyEmail.types';

function VerifyEmailResend({ onPress, loading, isResent }: TVerifyEmailResendProps) {
  return (
    <Box gap="s">
      <Box flexDirection="row" alignItems="center" gap="xs">
        <Text textId="screens.verifyEmail.noCode" variant="textBodySub" color="textSecondary" />
        <TextLink
          labelId="button.resendCode"
          onPress={onPress}
          loading={loading}
          testID="verifyEmailResendLink"
        />
      </Box>
      {isResent && (
        <Text
          textId="screens.verifyEmail.resent"
          variant="textBodySmall"
          color="statusPositivePrimary"
        />
      )}
    </Box>
  );
}

export default VerifyEmailResend;
