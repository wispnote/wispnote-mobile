import { TI18nId } from 'types/common';

export type TUseCountdownParams = {
  initialSeconds?: number;
  onExpire?: () => void;
};

export type TUseHandleVerifyEmailParams = {
  verificationToken: string;
  codeExpiresIn?: number;
  resendOnMount?: boolean;
};

export type TVerifyEmailCountdownProps = {
  secondsLeft?: number;
  codeLifetime?: number;
};

export type TVerifyEmailResendProps = {
  onPress: () => void;
  loading: boolean;
  disabled: boolean;
  isCodeExpired: boolean;
  noticeId?: TI18nId;
};
