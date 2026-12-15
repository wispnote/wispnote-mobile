import React from 'react';

import Box from 'components/core/Box';
import { VerifyEmailForm } from 'components/Forms';

import { TNavigationProps } from 'screens/AppNavigation.types';

import { useHandleVerifyEmail } from './VerifyEmail.hooks';
import VerifyEmailCountdown from './views/VerifyEmailCountdown';
import VerifyEmailResend from './views/VerifyEmailResend';

function VerifyEmail({ route: { params } }: TNavigationProps<'VerifyEmail'>) {
  const {
    handleSubmit,
    handleResendPressed,
    isPending,
    isResending,
    isResendBlocked,
    isCodeExpired,
    secondsLeft,
    codeLifetime,
    resendNoticeId,
    errorMessageId,
  } = useHandleVerifyEmail({
    verificationToken: params.verificationToken,
    codeExpiresIn: params.codeExpiresIn,
    resendOnMount: params.resendOnMount,
  });

  return (
    <VerifyEmailForm
      email={params.email}
      onSubmit={handleSubmit}
      onResend={handleResendPressed}
      loading={isPending}
      resendLoading={isResending}
      resendDisabled={isResendBlocked}
      isCodeExpired={isCodeExpired}
      errorMessageId={errorMessageId}
      bottomContent={
        <Box gap="s">
          <VerifyEmailCountdown secondsLeft={secondsLeft} codeLifetime={codeLifetime} />
          <VerifyEmailResend
            onPress={handleResendPressed}
            loading={isResending}
            disabled={isResendBlocked}
            isCodeExpired={isCodeExpired}
            noticeId={resendNoticeId}
          />
        </Box>
      }
    />
  );
}

export default VerifyEmail;
