export type TAuthState = {
  isInitialising: boolean;
  isSignedIn: boolean;
};

export type TAuthDispatch = {
  signIn: () => void;
  signOut: () => Promise<void>;
};

export type TAuthContext = {
  authState: TAuthState;
  authDispatch: TAuthDispatch;
};
