import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { TSignInFormData } from 'components/Forms/SignInForm/SignInForm.types';

import { useLogin } from 'api/auth';
import { TEmailNotVerifiedError } from 'api/auth/auth.types';
import ERROR_CODES from 'constants/errorCodes';
import { useAuthContext } from 'context/AuthProvider';
import { TI18nId, TRequestError } from 'types/common';

function useHandleSignIn() {
  const navigation = useNavigation();
  const { authDispatch } = useAuthContext();
  const [email, setEmail] = useState('');
  const [errorMessageId, setErrorMessageId] = useState<TI18nId>();
  const { login, isPending } = useLogin({
    onSuccess: authDispatch.signIn,
    onError: handleLoginError,
  });

  function handleLoginError(error?: TRequestError<Partial<TEmailNotVerifiedError>>) {
    const { errorCode, errorMessage, verificationToken } = error?.data ?? {};

    if (errorCode === ERROR_CODES.EMAIL_NOT_VERIFIED && verificationToken) {
      navigation.navigate('VerifyEmail', { email, verificationToken, resendOnMount: true });
      return;
    }

    setErrorMessageId(errorMessage ?? 'errors.unexpectedError');
  }

  function handleSubmit(values: TSignInFormData) {
    setErrorMessageId(undefined);
    setEmail(values.email);
    login(values);
  }

  return {
    handleSubmit,
    isPending,
    errorMessageId,
  };
}

export default useHandleSignIn;
