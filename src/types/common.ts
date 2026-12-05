import { ReactNode } from 'react';
import { AxiosResponse } from 'axios';
import { Query } from '@tanstack/react-query';

import { en } from 'translations';

export type TChildrenOnly = { children?: ReactNode };

export type TI18nId = keyof typeof en;

export type TCommonResponse<T, Error = unknown> = {
  errorCode: string;
  errorMessage: TI18nId;
  result: T;
} & Error;

export type TQueryHookParams<T = undefined> = {
  queryParams?: {
    enabled?: boolean;
    refetchInterval?: number | ((query: Query<any>) => number | false | undefined);
    retry?: boolean;
  };
} & TQueryHookParamsOptions<T>;

type TQueryHookParamsOptions<T> = T extends undefined ? { options?: T } : { options: T };

export type TMutationHook<TSuccess = unknown, TError = unknown> = {
  onSuccess?: (result?: TSuccess) => void;
  onError?: (result?: TError) => void;
};

export type TMutationHookParams<TSuccess = unknown, TError = unknown, TParams = unknown> = {
  onSuccess?: (result?: TSuccess, params?: TParams) => void;
  onError?: (result?: TError, params?: TParams) => void;
};

export type TRequestError<Error = unknown> =
  AxiosResponse<TCommonResponse<unknown, Error>> | undefined;

export type TPaginatedResponse<T> = {
  errorCode: never;
  errorMessage: never;
  result: {
    content: T[];
    isLastPage: boolean;
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
  };
};

export type TPaginationRequestParams<T = unknown> = {
  pageParam: number;
  size?: number;
} & T;
