import API_ENDPOINT from 'constants/apiEndpoint';
import Api from 'helpers/api';
import { TCommonResponse } from 'types/common';

import {
  TAppleLoginRequestParams,
  TConfirmEmailRequestParams,
  TGoogleLoginRequestParams,
  TLoginRequestParams,
  TMember,
  TRegisterRequestParams,
  TRegisterResponse,
  TResendVerificationRequestParams,
  TResendVerificationResponse,
  TTokenResponse,
} from './auth.types';

export async function requestLogin(
  params: TLoginRequestParams
): Promise<TCommonResponse<TTokenResponse>> {
  const response = await Api.post<TCommonResponse<TTokenResponse>>(API_ENDPOINT.LOGIN, params);
  return response.data;
}

export async function requestGoogleLogin(
  params: TGoogleLoginRequestParams
): Promise<TCommonResponse<TTokenResponse>> {
  const response = await Api.post<TCommonResponse<TTokenResponse>>(
    API_ENDPOINT.LOGIN_GOOGLE_ID_TOKEN,
    params
  );
  return response.data;
}

export async function requestAppleLogin(
  params: TAppleLoginRequestParams
): Promise<TCommonResponse<TTokenResponse>> {
  const response = await Api.post<TCommonResponse<TTokenResponse>>(
    API_ENDPOINT.LOGIN_APPLE_ID_TOKEN,
    params
  );
  return response.data;
}

export async function requestRegister(
  params: TRegisterRequestParams
): Promise<TCommonResponse<TRegisterResponse>> {
  const response = await Api.post<TCommonResponse<TRegisterResponse>>(
    API_ENDPOINT.REGISTER,
    params
  );
  return response.data;
}

// The verification endpoints authenticate with the verification token, not a session token.
export async function requestConfirmEmail({
  verificationToken,
  ...params
}: TConfirmEmailRequestParams): Promise<TCommonResponse<TTokenResponse>> {
  const response = await Api.post<TCommonResponse<TTokenResponse>>(
    API_ENDPOINT.EMAIL_VERIFICATION_CONFIRM,
    params,
    { headers: { Authorization: `Bearer ${verificationToken}` } }
  );
  return response.data;
}

export async function requestResendVerification({
  verificationToken,
}: TResendVerificationRequestParams): Promise<TCommonResponse<TResendVerificationResponse>> {
  const response = await Api.post<TCommonResponse<TResendVerificationResponse>>(
    API_ENDPOINT.EMAIL_VERIFICATION_RESEND,
    undefined,
    { headers: { Authorization: `Bearer ${verificationToken}` } }
  );
  return response.data;
}

export async function requestMember(): Promise<TCommonResponse<TMember>> {
  const response = await Api.get<TCommonResponse<TMember>>(API_ENDPOINT.MEMBERS_ME);
  return response.data;
}

export async function requestDeleteAccount(): Promise<void> {
  await Api.delete<void>(API_ENDPOINT.MEMBERS_ME);
}
