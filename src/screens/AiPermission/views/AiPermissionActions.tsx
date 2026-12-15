import React from 'react';

import Box from 'components/core/Box';
import Button from 'components/core/Button';

import { ACTIONS_MIN_HEIGHT } from '../AiPermission.constants';
import { TAiPermissionActionsProps } from '../AiPermission.types';

function AiPermissionActions({
  isLastSlide,
  isUpdating,
  isAllowing,
  isDeclining,
  onNext,
  onAllow,
  onNotNow,
}: TAiPermissionActionsProps) {
  return (
    <Box minHeight={ACTIONS_MIN_HEIGHT} justifyContent="flex-end" gap="m" px="m">
      {isLastSlide ? (
        <>
          <Button
            labelId="button.allow"
            loading={isAllowing}
            disabled={isUpdating}
            onPress={onAllow}
            testID="aiPermissionAllowButton"
          />
          <Button
            labelId="button.notNow"
            variant="secondary"
            loading={isDeclining}
            disabled={isUpdating}
            onPress={onNotNow}
            testID="aiPermissionNotNowButton"
          />
        </>
      ) : (
        <Button labelId="button.next" onPress={onNext} testID="aiPermissionNextButton" />
      )}
    </Box>
  );
}

export default AiPermissionActions;
