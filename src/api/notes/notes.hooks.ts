import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';
import queryString from 'query-string';

import mutateAsyncPromise from 'helpers/mutateAsyncPromise';
import usePaginationInfiniteQuery from 'hooks/usePaginationInfiniteQuery';
import { TCommonResponse, TMutationHook, TQueryHookParams, TRequestError } from 'types/common';

import noteKeys from './notes.queries';
import {
  requestCreateNote,
  requestDeleteNote,
  requestNoteDetail,
  requestNoteVolume,
  requestNotes,
  requestUpdateNote,
} from './notes.requests';
import {
  TNote,
  TNoteDetail,
  TNoteDetailRequestParams,
  TNoteVolume,
  TNotesListOptions,
} from './notes.types';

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

export function useNoteDetail({
  queryParams,
  options,
}: TQueryHookParams<TNoteDetailRequestParams>) {
  const { data, isLoading, isError, refetch } = useQuery<TCommonResponse<TNoteDetail>>({
    queryKey: noteKeys.detail(options.noteId),
    queryFn: () => requestNoteDetail(options),
    ...queryParams,
  });

  return {
    data: data?.result,
    isLoading,
    isError,
    refetch,
  };
}

export function useNoteVolume({ queryParams }: TQueryHookParams = {}) {
  const { data, isLoading, isError, refetch } = useQuery<TCommonResponse<TNoteVolume>>({
    queryKey: noteKeys.volume(),
    queryFn: requestNoteVolume,
    ...queryParams,
  });

  return {
    data: data?.result,
    isLoading,
    isError,
    refetch,
  };
}

export function useUpdateNote({ onSuccess, onError }: TMutationHook<TNote, TRequestError>) {
  const { mutate: updateNote, isPending } = useMutation({
    mutationFn: requestUpdateNote,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return { updateNote, isPending };
}

export function useDeleteNote({ onSuccess, onError }: TMutationHook<unknown, TRequestError>) {
  const { mutate: deleteNote, isPending } = useMutation({
    mutationFn: requestDeleteNote,
    onSuccess: () => onSuccess?.(),
    onError,
  });

  return { deleteNote, isPending };
}
