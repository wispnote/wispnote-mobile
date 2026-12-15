import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { TRegisterFormData } from 'components/Forms/RegisterForm/RegisterForm.types';

import { useRegister } from 'api/auth';
import { TRegisterResponse } from 'api/auth/auth.types';
import { TI18nId, TRequestError } from 'types/common';

function useHandleRegister() {
  const navigation = useNavigation();
  const [errorMessageId, setErrorMessageId] = useState<TI18nId>();
  const { register, isPending } = useRegister({
    onSuccess: handleRegisterSuccess,
    onError: handleRegisterError,
  });

  function handleRegisterSuccess(result?: TRegisterResponse) {
    if (!result) {
      return;
    }

    navigation.navigate('VerifyEmail', {
      email: result.email,
      verificationToken: result.verificationToken,
      codeExpiresIn: result.codeExpiresIn,
    });
  }

  function handleRegisterError(error?: TRequestError) {
    setErrorMessageId(error?.data?.errorMessage ?? 'errors.unexpectedError');
  }

  function handleSubmit(values: TRegisterFormData) {
    setErrorMessageId(undefined);
    register(values);
  }

  return {
    handleSubmit,
    isPending,
    errorMessageId,
  };
}

export default useHandleRegister;
