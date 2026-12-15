export type TAppleSignInCredential = {
  idToken: string;
  nonce: string;
  authorizationCode?: string;
};

export type TAppleSignInError = {
  code?: string;
};
