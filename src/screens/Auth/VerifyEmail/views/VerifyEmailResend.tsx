import React from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import TextLink from 'components/core/TextLink';

import { TVerifyEmailResendProps } from '../VerifyEmail.types';

function VerifyEmailResend({
  onPress,
  loading,
  disabled,
  isCodeExpired,
  noticeId,
}: TVerifyEmailResendProps) {
  return (
    <Box gap="s">
      {!isCodeExpired && (
        <Box flexDirection="row" alignItems="center" gap="xs">
          <Text textId="screens.verifyEmail.noCode" variant="textBodySub" color="textSecondary" />
          <TextLink
            labelId="button.resendCode"
            onPress={onPress}
            loading={loading}
            disabled={disabled}
            bottomOutline
            autoHeight={false}
            testID="verifyEmailResendLink"
          />
        </Box>
      )}
      {noticeId && <Text textId={noticeId} variant="textBodySmall" color="statusPositivePrimary" />}
    </Box>
  );
}

export default VerifyEmailResend;
