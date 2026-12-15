import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { useFeatureFlags, useMemberSetting, useUpdateMemberSetting } from 'api/memberSettings';
import memberSettingKeys from 'api/memberSettings/memberSettings.queries';
import { TUpdateMemberSettingRequestParams } from 'api/memberSettings/memberSettings.types';
import toaster from 'helpers/toaster';
import { TRequestError } from 'types/common';

function useAiSettings() {
  const queryClient = useQueryClient();
  const [pendingSetting, setPendingSetting] = useState<TUpdateMemberSettingRequestParams>();
  const { data: featureFlags } = useFeatureFlags();
  const { data: memberSetting } = useMemberSetting();
  const { updateMemberSetting, isPending } = useUpdateMemberSetting({
    onSuccess: handleUpdateSuccess,
    onError: handleUpdateError,
  });
  const setting = { ...memberSetting, ...pendingSetting };
  const isAiProcessingEnabled = !!setting.aiProcessingEnabled;

  async function handleUpdateSuccess() {
    await queryClient.invalidateQueries({ queryKey: memberSettingKeys.setting() });
    setPendingSetting(undefined);
  }

  function handleUpdateError(error?: TRequestError) {
    setPendingSetting(undefined);
    toaster.error({ titleId: error?.data?.errorMessage ?? 'errors.unexpectedError' });
  }

  function updateSetting(params: TUpdateMemberSettingRequestParams) {
    setPendingSetting(params);
    updateMemberSetting(params);
  }

  function handleAiProcessingChange(aiProcessingEnabled: boolean) {
    updateSetting({
      semanticSearchEnabled: aiProcessingEnabled && !!memberSetting?.semanticSearchEnabled,
      aiProcessingEnabled,
    });
  }

  function handleSemanticSearchChange(semanticSearchEnabled: boolean) {
    updateSetting({ semanticSearchEnabled });
  }

  return {
    isAvailable: !!memberSetting,
    isAiProcessingEnabled,
    isSemanticSearchAvailable: !!featureFlags?.semanticSearchAvailable && !!memberSetting,
    isSemanticSearchEnabled: isAiProcessingEnabled && !!setting.semanticSearchEnabled,
    isUpdating: isPending,
    handleAiProcessingChange,
    handleSemanticSearchChange,
  };
}

export default useAiSettings;
