import React from 'react';

import { VerifyEmailForm } from 'components/Forms';

import { TNavigationProps } from 'screens/AppNavigation.types';

import useHandleVerifyEmail from './VerifyEmail.hooks';
import VerifyEmailResend from './views/VerifyEmailResend';

function VerifyEmail({ route: { params } }: TNavigationProps<'VerifyEmail'>) {
  const { handleSubmit, handleResendPressed, isPending, isResending, isResent, errorMessageId } =
    useHandleVerifyEmail({
      verificationToken: params.verificationToken,
      resendOnMount: params.resendOnMount,
    });

  return (
    <VerifyEmailForm
      email={params.email}
      onSubmit={handleSubmit}
      loading={isPending}
      errorMessageId={errorMessageId}
      bottomContent={
        <VerifyEmailResend
          onPress={handleResendPressed}
          loading={isResending}
          isResent={isResent}
        />
      }
    />
  );
}

export default VerifyEmail;
