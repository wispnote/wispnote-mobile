import { keepPreviousData, useMutation } from '@tanstack/react-query';
import queryString from 'query-string';

import mutateAsyncPromise from 'helpers/mutateAsyncPromise';
import usePaginationInfiniteQuery from 'hooks/usePaginationInfiniteQuery';
import { TQueryHookParams } from 'types/common';

import noteKeys from './notes.queries';
import { requestCreateNote, requestNotes } from './notes.requests';
import { TNote, TNotesListOptions } from './notes.types';

// Awaitable on purpose: several chat messages can be in flight at once and each one needs its own
// result. Callbacks passed to `mutate` only fire for the latest call.
export function useCreateNote() {
  const { mutateAsync: createNote } = useMutation({
    mutationFn: requestCreateNote,
  });

  return {
    createNote: mutateAsyncPromise(createNote),
  };
}

export function useNotes({ queryParams, options }: TQueryHookParams<TNotesListOptions>) {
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
  } = usePaginationInfiniteQuery<TNote>({
    queryKey: filterParams ? noteKeys.filters(filterParams) : noteKeys.list(),
    queryFn: ({ pageParam }) => requestNotes({ pageParam: pageParam as number, ...options }),
    initialPageParam: 0,
    placeholderData: keepPreviousData,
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
