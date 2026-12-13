import { useQuery } from '@tanstack/react-query';

import { TCommonResponse, TQueryHookParams } from 'types/common';

import noteGroupKeys from './noteGroups.queries';
import { requestNoteGroups } from './noteGroups.requests';
import { TNoteGroup } from './noteGroups.types';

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
