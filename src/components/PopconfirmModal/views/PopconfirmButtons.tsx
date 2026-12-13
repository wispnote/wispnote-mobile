import React, { useState } from 'react';

import Box from 'components/core/Box';
import Button from 'components/core/Button';

import { getDefaultConfirmButtonVariant } from '../PopconfirmModal.helpers';
import { TPopconfirmButtonsProps } from '../PopconfirmModal.types';

function PopconfirmButtons({
  type,
  confirmButtonId = 'button.confirm',
  confirmButtonProps,
  onConfirm,
  showCancel = true,
  cancelButtonId = 'button.cancel',
  onCancel,
  hideModal,
}: TPopconfirmButtonsProps) {
  const [confirmLoading, setConfirmLoading] = useState(false);

  async function handleConfirm() {
    setConfirmLoading(true);
    await onConfirm?.();
    hideModal();
    setConfirmLoading(false);
  }

  return (
    <Box gap="sm" mt="l">
      {showCancel && (
        <Button
          labelId={cancelButtonId}
          variant="secondary"
          onPress={onCancel}
          testID="popconfirmCancelButton"
        />
      )}
      <Button
        labelId={confirmButtonId}
        variant={getDefaultConfirmButtonVariant(type)}
        testID="popconfirmConfirmButton"
        {...confirmButtonProps}
        loading={confirmLoading}
        onPress={handleConfirm}
      />
    </Box>
  );
}

export default PopconfirmButtons;
