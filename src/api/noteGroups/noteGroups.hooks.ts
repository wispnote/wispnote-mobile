import { useMutation, useQuery } from '@tanstack/react-query';

import {
  TCommonResponse,
  TMutationHook,
  TMutationHookParams,
  TQueryHookParams,
  TRequestError,
} from 'types/common';

import noteGroupKeys from './noteGroups.queries';
import {
  requestAddNoteToGroup,
  requestCreateNoteGroup,
  requestDeleteNoteGroup,
  requestNoteGroupDetail,
  requestNoteGroups,
} from './noteGroups.requests';
import {
  TNoteGroup,
  TNoteGroupDetailRequestParams,
  TNoteGroupMembershipRequestParams,
} from './noteGroups.types';

export function useNoteGroups({ queryParams }: TQueryHookParams = {}) {
  const { data, isLoading, isError, refetch } = useQuery<TCommonResponse<TNoteGroup[]>>({
    queryKey: noteGroupKeys.list(),
    queryFn: requestNoteGroups,
    ...queryParams,
  });

  return {
    data: data?.result ?? [],
    isLoading,
    isError,
    refetch,
  };
}

export function useNoteGroupDetail({
  queryParams,
  options,
}: TQueryHookParams<TNoteGroupDetailRequestParams>) {
  const { data, isLoading, isError, refetch } = useQuery<TCommonResponse<TNoteGroup>>({
    queryKey: noteGroupKeys.detail(options.noteGroupId),
    queryFn: () => requestNoteGroupDetail(options),
    ...queryParams,
  });

  return {
    data: data?.result,
    isLoading,
    isError,
    refetch,
  };
}

export function useCreateNoteGroup({
  onSuccess,
  onError,
}: TMutationHook<TNoteGroup, TRequestError>) {
  const { mutate: createNoteGroup, isPending } = useMutation({
    mutationFn: requestCreateNoteGroup,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return { createNoteGroup, isPending };
}

export function useDeleteNoteGroup({ onSuccess, onError }: TMutationHook<unknown, TRequestError>) {
  const { mutate: deleteNoteGroup, isPending } = useMutation({
    mutationFn: requestDeleteNoteGroup,
    onSuccess: () => onSuccess?.(),
    onError,
  });

  return { deleteNoteGroup, isPending };
}

export function useAddNoteToGroup({
  onSuccess,
  onError,
}: TMutationHookParams<unknown, TRequestError, TNoteGroupMembershipRequestParams>) {
  const { mutate: addNoteToGroup, isPending } = useMutation({
    mutationFn: requestAddNoteToGroup,
    onSuccess: (_, params) => onSuccess?.(undefined, params),
    onError: (error: TRequestError, params) => onError?.(error, params),
  });

  return { addNoteToGroup, isPending };
}
