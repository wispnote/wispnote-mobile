export type TUseHandleVerifyEmailParams = {
  verificationToken: string;
  resendOnMount?: boolean;
};

export type TVerifyEmailResendProps = {
  onPress: () => void;
  loading: boolean;
  isResent: boolean;
};
