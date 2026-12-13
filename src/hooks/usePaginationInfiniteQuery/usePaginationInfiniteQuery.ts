import { useInfiniteQuery } from '@tanstack/react-query';

import { TPaginatedResponse } from 'types/common';

import { TUsePaginationInfiniteQueryParams } from './usePaginationInfiniteQuery.types';

function usePaginationInfiniteQuery<T>(
  params: TUsePaginationInfiniteQueryParams<TPaginatedResponse<T>>
) {
  const result = useInfiniteQuery<TPaginatedResponse<T>>({
    ...params,
    getNextPageParam: (lastPage, allPages) =>
      !lastPage.result.isLastPage ? allPages.length : undefined,
    retry: 1,
  });

  const allRows = result?.data?.pages?.flatMap((response) => response?.result?.content) ?? [];

  return {
    ...result,
    data: allRows,
    totalElements: result?.data?.pages?.[0]?.result?.totalElements,
  };
}

export default usePaginationInfiniteQuery;
