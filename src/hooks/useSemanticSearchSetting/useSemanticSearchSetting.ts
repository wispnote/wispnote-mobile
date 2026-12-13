import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { useFeatureFlags, useMemberSetting, useUpdateMemberSetting } from 'api/memberSettings';
import memberSettingKeys from 'api/memberSettings/memberSettings.queries';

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

  function handleUpdateError() {
    setPendingValue(undefined);
  }

  function handleSemanticSearchChange(semanticSearchEnabled: boolean) {
    setPendingValue(semanticSearchEnabled);
    updateMemberSetting({ semanticSearchEnabled });
  }

  return {
    isSemanticSearchAvailable: !!featureFlags?.semanticSearchAvailable && !!memberSetting,
    isSemanticSearchEnabled: pendingValue ?? !!memberSetting?.semanticSearchEnabled,
    isUpdating: isPending,
    handleSemanticSearchChange,
  };
}

export default useSemanticSearchSetting;
