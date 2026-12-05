import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { TVerifyEmailFormData } from 'components/Forms/VerifyEmailForm/VerifyEmailForm.types';

import { useConfirmEmail, useResendVerification } from 'api/auth';
import { useAuthContext } from 'context/AuthProvider';
import { TI18nId, TRequestError } from 'types/common';

import { SESSION_EXPIRED_STATUS } from './VerifyEmail.constants';
import { TUseHandleVerifyEmailParams } from './VerifyEmail.types';

function useHandleVerifyEmail({ verificationToken, resendOnMount }: TUseHandleVerifyEmailParams) {
  const navigation = useNavigation();
  const { authDispatch } = useAuthContext();
  const [errorMessageId, setErrorMessageId] = useState<TI18nId>();
  const [isResent, setIsResent] = useState(false);
  const { confirmEmail, isPending } = useConfirmEmail({
    onSuccess: authDispatch.signIn,
    onError: handleError,
  });
  const { resendVerification, isPending: isResending } = useResendVerification({
    onSuccess: () => setIsResent(true),
    onError: handleError,
  });

  useEffect(() => {
    if (resendOnMount) {
      resendVerification({ verificationToken });
    }
  }, []);

  // The verification token is short lived; once it is rejected the only way on is to sign in again.
  function handleError(error?: TRequestError) {
    if (error?.status === SESSION_EXPIRED_STATUS) {
      navigation.navigate('SignIn');
      return;
    }

    setErrorMessageId(error?.data?.errorMessage ?? 'errors.unexpectedError');
  }

  function handleSubmit({ code }: TVerifyEmailFormData) {
    setErrorMessageId(undefined);
    confirmEmail({ verificationToken, code });
  }

  function handleResendPressed() {
    setErrorMessageId(undefined);
    setIsResent(false);
    resendVerification({ verificationToken });
  }

  return {
    handleSubmit,
    handleResendPressed,
    isPending,
    isResending,
    isResent,
    errorMessageId,
  };
}

export default useHandleVerifyEmail;
