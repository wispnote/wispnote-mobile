import React from 'react';

import Box from 'components/core/Box';
import Button from 'components/core/Button';

import { popconfirmRef } from 'App';
import useAiProcessingSetting from 'hooks/useAiProcessingSetting';

import { ACTIONS_MIN_HEIGHT } from '../AiPermission.constants';
import { TAiPermissionActionsProps } from '../AiPermission.types';

function AiPermissionActions({ isLastSlide, onNext }: TAiPermissionActionsProps) {
  const { pendingValue, isUpdating, handleAiProcessingChange } = useAiProcessingSetting();

  function handleNotNowPress() {
    popconfirmRef.current?.show({
      type: 'danger',
      titleId: 'screens.aiPermission.decline.title',
      descriptionId: 'screens.aiPermission.decline.description',
      confirmButtonId: 'button.dontAllow',
      cancelButtonId: 'button.goBack',
      onConfirm: () => handleAiProcessingChange(false),
    });
  }

  if (!isLastSlide) {
    return (
      <Box minHeight={ACTIONS_MIN_HEIGHT} justifyContent="flex-end" px="m">
        <Button labelId="button.next" onPress={onNext} testID="aiPermissionNextButton" />
      </Box>
    );
  }

  return (
    <Box minHeight={ACTIONS_MIN_HEIGHT} justifyContent="flex-end" gap="m" px="m">
      <Button
        labelId="button.allow"
        loading={isUpdating && pendingValue === true}
        disabled={isUpdating}
        onPress={() => handleAiProcessingChange(true)}
        testID="aiPermissionAllowButton"
      />
      <Button
        labelId="button.notNow"
        variant="secondary"
        loading={isUpdating && pendingValue === false}
        disabled={isUpdating}
        onPress={handleNotNowPress}
        testID="aiPermissionNotNowButton"
      />
    </Box>
  );
}

export default AiPermissionActions;
