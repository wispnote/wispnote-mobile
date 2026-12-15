import { useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { TVerifyEmailFormData } from 'components/Forms/VerifyEmailForm/VerifyEmailForm.types';

import { useConfirmEmail, useResendVerification } from 'api/auth';
import { TResendVerificationResponse } from 'api/auth/auth.types';
import { useAuthContext } from 'context/AuthProvider';
import { TI18nId, TRequestError } from 'types/common';

import {
  COUNTDOWN_TICK_MS,
  RESEND_REJECTED_STATUS,
  SESSION_EXPIRED_STATUS,
} from './VerifyEmail.constants';
import { toExpiresAt, toSecondsLeft } from './VerifyEmail.helpers';
import { TUseCountdownParams, TUseHandleVerifyEmailParams } from './VerifyEmail.types';

export function useCountdown({ initialSeconds, onExpire }: TUseCountdownParams) {
  const [expiresAt, setExpiresAt] = useState(() => toExpiresAt(initialSeconds));
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (expiresAt === undefined) {
      return undefined;
    }

    const interval = setInterval(() => {
      const nextSecondsLeft = toSecondsLeft(expiresAt);

      setSecondsLeft(nextSecondsLeft);

      if (nextSecondsLeft === 0) {
        clearInterval(interval);
        onExpire?.();
      }
    }, COUNTDOWN_TICK_MS);

    return () => clearInterval(interval);
  }, [expiresAt]);

  function restartCountdown(seconds: number) {
    setExpiresAt(toExpiresAt(seconds));
    setSecondsLeft(seconds);
  }

  return { secondsLeft, restartCountdown };
}

export function useHandleVerifyEmail({
  verificationToken,
  codeExpiresIn,
  resendOnMount = false,
}: TUseHandleVerifyEmailParams) {
  const navigation = useNavigation();
  const { authDispatch } = useAuthContext();
  const [errorMessageId, setErrorMessageId] = useState<TI18nId>();
  const [resendNoticeId, setResendNoticeId] = useState<TI18nId>();
  const [isResendRejected, setIsResendRejected] = useState(false);
  const [codeLifetime, setCodeLifetime] = useState(codeExpiresIn);
  const isAutoResendRef = useRef(resendOnMount);
  const { secondsLeft, restartCountdown } = useCountdown({
    initialSeconds: codeExpiresIn,
    onExpire: handleCodeExpired,
  });
  const isCodeExpired = secondsLeft === 0;
  const { confirmEmail, isPending } = useConfirmEmail({
    onSuccess: authDispatch.signIn,
    onError: handleError,
  });
  const { resendVerification, isPending: isResending } = useResendVerification({
    onSuccess: handleResendSuccess,
    onError: handleResendError,
  });

  useEffect(() => {
    if (resendOnMount) {
      resendVerification({ verificationToken });
    }
  }, []);

  function handleCodeExpired() {
    setErrorMessageId(undefined);
    setResendNoticeId(undefined);
  }

  // The verification token is short lived; once it is rejected the only way on is to sign in again.
  function handleError(error?: TRequestError) {
    if (error?.status === SESSION_EXPIRED_STATUS) {
      navigation.navigate('SignIn');
      return;
    }

    setErrorMessageId(error?.data?.errorMessage ?? 'errors.unexpectedError');
  }

  function handleResendSuccess(result?: TResendVerificationResponse) {
    if (!result) {
      return;
    }

    setCodeLifetime(result.codeExpiresIn);
    restartCountdown(result.codeExpiresIn);
    setResendNoticeId(
      isAutoResendRef.current
        ? 'screens.verifyEmail.resentFromSignIn'
        : 'screens.verifyEmail.resent'
    );
    isAutoResendRef.current = false;
  }

  function handleResendError(error?: TRequestError) {
    isAutoResendRef.current = false;
    setIsResendRejected(error?.status === RESEND_REJECTED_STATUS);
    handleError(error);
  }

  function handleSubmit({ code }: TVerifyEmailFormData) {
    setErrorMessageId(undefined);
    confirmEmail({ verificationToken, code });
  }

  function handleResendPressed() {
    setErrorMessageId(undefined);
    setResendNoticeId(undefined);
    resendVerification({ verificationToken });
  }

  return {
    handleSubmit,
    handleResendPressed,
    isPending,
    isResending,
    isResendBlocked: isResending || isResendRejected,
    isCodeExpired,
    secondsLeft,
    codeLifetime,
    resendNoticeId,
    errorMessageId,
  };
}
