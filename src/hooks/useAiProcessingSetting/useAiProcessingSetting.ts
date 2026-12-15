import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { useMemberSetting, useUpdateMemberSetting } from 'api/memberSettings';
import memberSettingKeys from 'api/memberSettings/memberSettings.queries';
import toaster from 'helpers/toaster';
import { TRequestError } from 'types/common';

function useAiProcessingSetting() {
  const queryClient = useQueryClient();
  const [pendingValue, setPendingValue] = useState<boolean>();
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

  function handleAiProcessingChange(aiProcessingEnabled: boolean) {
    setPendingValue(aiProcessingEnabled);
    updateMemberSetting({
      semanticSearchEnabled: aiProcessingEnabled && !!memberSetting?.semanticSearchEnabled,
      aiProcessingEnabled,
    });
  }

  return {
    isAiProcessingAvailable: !!memberSetting,
    isAiProcessingEnabled: pendingValue ?? !!memberSetting?.aiProcessingEnabled,
    isUpdating: isPending,
    pendingValue,
    handleAiProcessingChange,
  };
}

export default useAiProcessingSetting;
