import { useMutation, useQueries, useQuery } from '@tanstack/react-query';
import queryString from 'query-string';

import { TMutationHook, TPaginatedResponse, TQueryHookParams, TRequestError } from 'types/common';

import { OPEN_AUTOMATION_OPTIONS } from './automations.constants';
import automationKeys from './automations.queries';
import {
  requestAutomations,
  requestCreateAutomation,
  requestDeleteAutomation,
  requestToggleAutomation,
  requestUpdateAutomation,
} from './automations.requests';
import {
  TAutomation,
  TAutomationsListOptions,
  TOpenAutomationGroupsOptions,
} from './automations.types';

export function useAutomations({
  queryParams,
  options,
}: TQueryHookParams<TAutomationsListOptions>) {
  const { data, isLoading, isError, refetch } = useQuery<TPaginatedResponse<TAutomation>>({
    queryKey: automationKeys.filters(queryString.stringify(options)),
    queryFn: () => requestAutomations({ pageParam: 0, ...options }),
    ...queryParams,
  });

  return {
    data: data?.result.content ?? [],
    isLoading,
    isError,
    refetch,
  };
}

export function useOpenAutomationGroupIds({
  queryParams,
  options,
}: TQueryHookParams<TOpenAutomationGroupsOptions>) {
  const results = useQueries({
    queries: options.noteGroupIds.map((noteGroupId) => {
      const filterParams = { ...OPEN_AUTOMATION_OPTIONS, requiredGroupId: noteGroupId };

      return {
        queryKey: automationKeys.filters(queryString.stringify(filterParams)),
        queryFn: () => requestAutomations({ pageParam: 0, ...filterParams }),
        ...queryParams,
      };
    }),
  });

  return {
    data: options.noteGroupIds.filter(
      (_, index) => (results[index]?.data?.result.content.length ?? 0) > 0
    ),
  };
}

export function useCreateAutomation({
  onSuccess,
  onError,
}: TMutationHook<TAutomation, TRequestError>) {
  const { mutate: createAutomation, isPending } = useMutation({
    mutationFn: requestCreateAutomation,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return { createAutomation, isPending };
}

export function useUpdateAutomation({
  onSuccess,
  onError,
}: TMutationHook<TAutomation, TRequestError>) {
  const { mutate: updateAutomation, isPending } = useMutation({
    mutationFn: requestUpdateAutomation,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return { updateAutomation, isPending };
}

export function useToggleAutomation({
  onSuccess,
  onError,
}: TMutationHook<TAutomation, TRequestError>) {
  const { mutate: toggleAutomation, isPending } = useMutation({
    mutationFn: requestToggleAutomation,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return { toggleAutomation, isPending };
}

export function useDeleteAutomation({ onSuccess, onError }: TMutationHook<unknown, TRequestError>) {
  const { mutate: deleteAutomation, isPending } = useMutation({
    mutationFn: requestDeleteAutomation,
    onSuccess: () => onSuccess?.(),
    onError,
  });

  return { deleteAutomation, isPending };
}
