import queryString from 'query-string';

import usePaginationInfiniteQuery from 'hooks/usePaginationInfiniteQuery';
import { TQueryHookParams } from 'types/common';

import sourceKeys from './sources.queries';
import { requestSources } from './sources.requests';
import { TSource, TSourcesListOptions } from './sources.types';

export function useSources({ queryParams, options }: TQueryHookParams<TSourcesListOptions>) {
  const filterParams = queryString.stringify(options);

  const {
    data,
    totalElements,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePaginationInfiniteQuery<TSource>({
    queryKey: filterParams ? sourceKeys.filters(filterParams) : sourceKeys.list(),
    queryFn: ({ pageParam }) => requestSources({ pageParam: pageParam as number, ...options }),
    initialPageParam: 0,
    ...queryParams,
  });

  return {
    data,
    totalElements,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
}
