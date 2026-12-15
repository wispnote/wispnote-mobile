import { useMutation, useQuery } from '@tanstack/react-query';

import {
  TCommonResponse,
  TMutationHook,
  TMutationHookParams,
  TQueryHookParams,
  TRequestError,
} from 'types/common';

import authKeys from './auth.queries';
import {
  requestAppleLogin,
  requestConfirmEmail,
  requestDeleteAccount,
  requestGoogleLogin,
  requestLogin,
  requestMember,
  requestRegister,
  requestResendVerification,
} from './auth.requests';
import {
  TEmailNotVerifiedError,
  TMember,
  TRegisterResponse,
  TResendVerificationResponse,
  TTokenResponse,
} from './auth.types';

export function useLogin({
  onSuccess,
  onError,
}: TMutationHookParams<TTokenResponse, TRequestError<Partial<TEmailNotVerifiedError>>>) {
  const { mutate: login, isPending } = useMutation({
    mutationFn: requestLogin,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return {
    login,
    isPending,
  };
}

export function useGoogleLogin({
  onSuccess,
  onError,
}: TMutationHookParams<TTokenResponse, TRequestError>) {
  const { mutate: googleLogin, isPending } = useMutation({
    mutationFn: requestGoogleLogin,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return {
    googleLogin,
    isPending,
  };
}

export function useAppleLogin({
  onSuccess,
  onError,
}: TMutationHookParams<TTokenResponse, TRequestError>) {
  const { mutate: appleLogin, isPending } = useMutation({
    mutationFn: requestAppleLogin,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return {
    appleLogin,
    isPending,
  };
}

export function useRegister({
  onSuccess,
  onError,
}: TMutationHookParams<TRegisterResponse, TRequestError>) {
  const { mutate: register, isPending } = useMutation({
    mutationFn: requestRegister,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return {
    register,
    isPending,
  };
}

export function useConfirmEmail({
  onSuccess,
  onError,
}: TMutationHookParams<TTokenResponse, TRequestError>) {
  const { mutate: confirmEmail, isPending } = useMutation({
    mutationFn: requestConfirmEmail,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return {
    confirmEmail,
    isPending,
  };
}

export function useResendVerification({
  onSuccess,
  onError,
}: TMutationHookParams<TResendVerificationResponse, TRequestError>) {
  const { mutate: resendVerification, isPending } = useMutation({
    mutationFn: requestResendVerification,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return {
    resendVerification,
    isPending,
  };
}

export function useMember({ queryParams }: TQueryHookParams = {}) {
  const { data, isLoading, isError } = useQuery<TCommonResponse<TMember>>({
    queryKey: authKeys.member(),
    queryFn: requestMember,
    ...queryParams,
  });

  return {
    data: data?.result,
    isLoading,
    isError,
  };
}

export function useDeleteAccount({ onSuccess, onError }: TMutationHook<unknown, TRequestError>) {
  const { mutate: deleteAccount, isPending } = useMutation({
    mutationFn: requestDeleteAccount,
    onSuccess: () => onSuccess?.(),
    onError,
  });

  return { deleteAccount, isPending };
}
