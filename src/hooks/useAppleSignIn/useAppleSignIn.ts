import { useState } from 'react';

import { useAppleLogin } from 'api/auth';
import { useAuthContext } from 'context/AuthProvider';
import appleSignIn from 'helpers/appleSignIn';
import { TI18nId, TRequestError } from 'types/common';

function useAppleSignIn() {
  const { authDispatch } = useAuthContext();
  const [isRequestingCredential, setIsRequestingCredential] = useState(false);
  const [errorMessageId, setErrorMessageId] = useState<TI18nId>();
  const { appleLogin, isPending } = useAppleLogin({
    onSuccess: authDispatch.signIn,
    onError: handleLoginError,
  });

  function handleLoginError(error?: TRequestError) {
    setErrorMessageId(error?.data?.errorMessage ?? 'errors.appleSignIn.failed');
  }

  async function handleAppleSignInPressed() {
    setErrorMessageId(undefined);
    setIsRequestingCredential(true);

    try {
      const credential = await appleSignIn.requestCredential();

      if (credential) {
        appleLogin(credential);
      }
    } catch {
      setErrorMessageId('errors.appleSignIn.failed');
    } finally {
      setIsRequestingCredential(false);
    }
  }

  return {
    isAppleSignInAvailable: appleSignIn.isAvailable(),
    handleAppleSignInPressed,
    isAppleSignInPending: isRequestingCredential || isPending,
    appleErrorMessageId: errorMessageId,
  };
}

export default useAppleSignIn;
