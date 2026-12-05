import { ASYNC_NOOP, NOOP } from 'constants/noop';

import { TAuthDispatch, TAuthState } from './AuthProvider.types';

export const INITIAL_STATE: TAuthState = {
  isInitialising: true,
  isSignedIn: false,
};

export const INITIAL_DISPATCH: TAuthDispatch = {
  signIn: NOOP,
  signOut: ASYNC_NOOP,
};
