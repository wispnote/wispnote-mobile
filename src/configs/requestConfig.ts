import axios, { AxiosError, AxiosResponse } from 'axios';
import Config from 'react-native-config';
import { getTimeZone } from 'react-native-localize';

import { TTokenResponse } from 'api/auth/auth.types';
import API_ENDPOINT, { TOKEN_PAIR_ENDPOINTS } from 'constants/apiEndpoint';
import getDeviceLanguage from 'helpers/deviceLanguage';
import generateTraceId from 'helpers/generateTraceId';
import secureStorage from 'helpers/secureStorage';
import { TCommonResponse } from 'types/common';

import { TRetriableRequestConfig, TSessionExpiredListener } from './requestConfig.types';

const sessionExpiredListeners = new Set<TSessionExpiredListener>();

let refreshRequest: Promise<string | null> | null = null;

export const ApiClient = axios.create({
  baseURL: Config.BASE_API_URL,
  timeout: 25 * 1000,
  headers: {
    'Content-Type': 'application/json',
  },
});

async function requestNewTokens(refreshToken: string): Promise<string | null> {
  try {
    const response = await axios.post<TCommonResponse<TTokenResponse>>(
      `${Config.BASE_API_URL}${API_ENDPOINT.REFRESH_TOKEN}`,
      { token: refreshToken }
    );
    const { accessToken, refreshToken: rotatedRefreshToken } = response.data.result;

    await secureStorage.saveTokens({ accessToken, refreshToken: rotatedRefreshToken });

    return accessToken;
  } catch {
    await secureStorage.removeTokens();
    sessionExpiredListeners.forEach((listener) => listener());

    return null;
  }
}

// Single flight: every 401 that arrives while a refresh is running waits on the same promise,
// because a rotating refresh token can only be spent once.
function refreshTokens(refreshToken: string): Promise<string | null> {
  if (!refreshRequest) {
    refreshRequest = requestNewTokens(refreshToken).finally(() => {
      refreshRequest = null;
    });
  }

  return refreshRequest;
}

async function storeTokensOnLogin(response: AxiosResponse): Promise<AxiosResponse> {
  if (response.config.url && TOKEN_PAIR_ENDPOINTS.includes(response.config.url)) {
    const { accessToken, refreshToken } = (response.data as TCommonResponse<TTokenResponse>).result;

    await secureStorage.saveTokens({ accessToken, refreshToken });
  }

  return response;
}

// Rejects with the response, not the axios error: queryClient, mutateAsyncPromise and
// TRequestError all read `error.status` and `error.data.errorCode` directly.
async function refreshOnUnauthorized(error: AxiosError) {
  const originalRequest = error?.config as TRetriableRequestConfig | undefined;
  const refreshToken = secureStorage.getTokens()?.refreshToken;
  const sentAccessToken = originalRequest?.headers?.Authorization;
  const isSessionRequest =
    !!refreshToken && sentAccessToken === `Bearer ${secureStorage.getTokens()?.accessToken}`;

  if (
    error?.response?.status !== 401 ||
    !originalRequest ||
    !isSessionRequest ||
    originalRequest.alreadyRetried
  ) {
    return Promise.reject(error?.response ?? error);
  }

  const accessToken = await refreshTokens(refreshToken);

  if (!accessToken) {
    return Promise.reject(error?.response ?? error);
  }

  originalRequest.alreadyRetried = true;
  originalRequest.headers.set('Authorization', `Bearer ${accessToken}`);

  return ApiClient(originalRequest);
}

ApiClient.interceptors.request.use(
  (request) => {
    const accessToken = secureStorage.getTokens()?.accessToken;

    request.headers.set('X-Time-Zone', getTimeZone());
    request.headers.set('X-B3-TraceId', generateTraceId(16));
    request.headers.set('X-B3-SpanId', generateTraceId(8));
    request.headers.set('Accept-Language', getDeviceLanguage());

    if (accessToken && !request.headers.has('Authorization')) {
      request.headers.set('Authorization', `Bearer ${accessToken}`);
    }

    return request;
  },
  (error) => Promise.reject(error)
);

ApiClient.interceptors.response.use(storeTokensOnLogin, refreshOnUnauthorized);

export function onSessionExpired(listener: TSessionExpiredListener): () => void {
  sessionExpiredListeners.add(listener);

  return () => {
    sessionExpiredListeners.delete(listener);
  };
}
