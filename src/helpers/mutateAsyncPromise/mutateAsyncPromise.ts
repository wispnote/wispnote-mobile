import { UseMutateAsyncFunction } from '@tanstack/react-query';

import { TCommonResponse } from 'types/common';

function mutateAsyncPromise<Params, Result>(
  mutateAsync: UseMutateAsyncFunction<TCommonResponse<Result>, Error, Params, unknown>
) {
  return async (data: Params): Promise<TCommonResponse<Result>> => {
    try {
      return await mutateAsync(data);
    } catch (e: any) {
      const { errorCode, errorMessage } = e?.data || {};

      if (errorCode && errorMessage) {
        return {
          errorCode,
          errorMessage,
        } as TCommonResponse<Result>;
      }

      throw e;
    }
  };
}

export default mutateAsyncPromise;
