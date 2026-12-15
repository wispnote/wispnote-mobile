export type TAuthScreensParams = {
  SignIn: undefined;
  Register: undefined;
  VerifyEmail: {
    email: string;
    verificationToken: string;
    codeExpiresIn?: number;
    resendOnMount?: boolean;
  };
};
