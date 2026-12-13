import { useMutation, useQuery } from '@tanstack/react-query';

import { TCommonResponse, TMutationHook, TQueryHookParams, TRequestError } from 'types/common';

import memberSettingKeys from './memberSettings.queries';
import {
  requestFeatureFlags,
  requestMemberSetting,
  requestUpdateMemberSetting,
} from './memberSettings.requests';
import { TFeatureFlags, TMemberSetting } from './memberSettings.types';

export function useMemberSetting({ queryParams }: TQueryHookParams = {}) {
  const { data, isLoading, isError } = useQuery<TCommonResponse<TMemberSetting>>({
    queryKey: memberSettingKeys.setting(),
    queryFn: requestMemberSetting,
    ...queryParams,
  });

  return {
    data: data?.result,
    isLoading,
    isError,
  };
}

export function useFeatureFlags({ queryParams }: TQueryHookParams = {}) {
  const { data, isLoading, isError } = useQuery<TCommonResponse<TFeatureFlags>>({
    queryKey: memberSettingKeys.featureFlags(),
    queryFn: requestFeatureFlags,
    ...queryParams,
  });

  return {
    data: data?.result,
    isLoading,
    isError,
  };
}

export function useUpdateMemberSetting({
  onSuccess,
  onError,
}: TMutationHook<TMemberSetting, TRequestError> = {}) {
  const { mutate: updateMemberSetting, isPending } = useMutation({
    mutationFn: requestUpdateMemberSetting,
    onSuccess: (response) => onSuccess?.(response.result),
    onError,
  });

  return { updateMemberSetting, isPending };
}
