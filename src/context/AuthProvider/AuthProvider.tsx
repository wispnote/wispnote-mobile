import React, { createContext, ReactElement, useContext, useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { onSessionExpired } from 'configs/requestConfig';
import { NOOP } from 'constants/noop';
import googleSignIn from 'helpers/googleSignIn';
import secureStorage from 'helpers/secureStorage';
import { TChildrenOnly } from 'types/common';

import { INITIAL_DISPATCH, INITIAL_STATE } from './AuthProvider.constants';
import { TAuthContext, TAuthState } from './AuthProvider.types';

const authContext = createContext<TAuthContext>({
  authState: INITIAL_STATE,
  authDispatch: INITIAL_DISPATCH,
});

function AuthProvider({ children }: TChildrenOnly): ReactElement {
  const queryClient = useQueryClient();
  const [state, setState] = useState<TAuthState>(INITIAL_STATE);

  function handleSessionExpired() {
    queryClient.clear();
    setState({ isInitialising: false, isSignedIn: false });
  }

  useEffect(() => {
    async function restoreSession() {
      const tokens = await secureStorage.loadTokens();

      setState({ isInitialising: false, isSignedIn: !!tokens });
    }

    restoreSession();

    return onSessionExpired(handleSessionExpired);
  }, []);

  function signIn() {
    setState({ isInitialising: false, isSignedIn: true });
  }

  async function signOut() {
    await secureStorage.removeTokens();
    await googleSignIn.clear().catch(NOOP);
    queryClient.clear();
    setState({ isInitialising: false, isSignedIn: false });
  }

  const value: TAuthContext = {
    authState: state,
    authDispatch: {
      signIn,
      signOut,
    },
  };

  return <authContext.Provider value={value}>{children}</authContext.Provider>;
}

export default AuthProvider;

export const useAuthContext = (): TAuthContext => useContext(authContext);
