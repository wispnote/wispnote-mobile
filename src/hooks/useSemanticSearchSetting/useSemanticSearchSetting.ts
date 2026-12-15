import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { useFeatureFlags, useMemberSetting, useUpdateMemberSetting } from 'api/memberSettings';
import memberSettingKeys from 'api/memberSettings/memberSettings.queries';
import toaster from 'helpers/toaster';
import { TRequestError } from 'types/common';

function useSemanticSearchSetting() {
  const queryClient = useQueryClient();
  const [pendingValue, setPendingValue] = useState<boolean>();
  const { data: featureFlags } = useFeatureFlags();
  const { data: memberSetting } = useMemberSetting();
  const { updateMemberSetting, isPending } = useUpdateMemberSetting({
    onSuccess: handleUpdateSuccess,
    onError: handleUpdateError,
  });

  async function handleUpdateSuccess() {
    await queryClient.invalidateQueries({ queryKey: memberSettingKeys.setting() });
    setPendingValue(undefined);
  }

  function handleUpdateError(error?: TRequestError) {
    setPendingValue(undefined);
    toaster.error({ titleId: error?.data?.errorMessage ?? 'errors.unexpectedError' });
  }

  function handleSemanticSearchChange(semanticSearchEnabled: boolean) {
    setPendingValue(semanticSearchEnabled);
    updateMemberSetting({ semanticSearchEnabled });
  }

  return {
    isSemanticSearchAvailable: !!featureFlags?.semanticSearchAvailable && !!memberSetting,
    isSemanticSearchAllowed: !!memberSetting?.aiProcessingEnabled,
    isSemanticSearchEnabled: pendingValue ?? !!memberSetting?.semanticSearchEnabled,
    isUpdating: isPending,
    handleSemanticSearchChange,
  };
}

export default useSemanticSearchSetting;
