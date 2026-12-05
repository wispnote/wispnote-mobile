import { useState } from 'react';

import { useGoogleLogin } from 'api/auth';
import { useAuthContext } from 'context/AuthProvider';
import googleSignIn from 'helpers/googleSignIn';
import { TI18nId, TRequestError } from 'types/common';

function useGoogleSignIn() {
  const { authDispatch } = useAuthContext();
  const [isRequestingIdToken, setIsRequestingIdToken] = useState(false);
  const [errorMessageId, setErrorMessageId] = useState<TI18nId>();
  const { googleLogin, isPending } = useGoogleLogin({
    onSuccess: authDispatch.signIn,
    onError: handleLoginError,
  });

  function handleLoginError(error?: TRequestError) {
    setErrorMessageId(error?.data?.errorMessage ?? 'errors.googleSignIn.failed');
  }

  async function handleGoogleSignInPressed() {
    setErrorMessageId(undefined);
    setIsRequestingIdToken(true);

    try {
      const idToken = await googleSignIn.requestIdToken();

      if (idToken) {
        googleLogin({ idToken });
      }
    } catch {
      setErrorMessageId('errors.googleSignIn.failed');
    } finally {
      setIsRequestingIdToken(false);
    }
  }

  return {
    isGoogleSignInAvailable: googleSignIn.isAvailable(),
    handleGoogleSignInPressed,
    isGoogleSignInPending: isRequestingIdToken || isPending,
    googleErrorMessageId: errorMessageId,
  };
}

export default useGoogleSignIn;
