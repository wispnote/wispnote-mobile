import React from 'react';

import DetachModal from 'components/core/DetachModal';
import Text from 'components/core/Text';

import useDetachModalRef from 'hooks/useDetachModalRef';

import { TPopconfirmModalProps, TPopconfirmModalState } from './PopconfirmModal.types';
import PopconfirmButtons from './views/PopconfirmButtons';

function PopconfirmModal({ ref }: TPopconfirmModalProps) {
  const {
    detachModalRef,
    state: modalState,
    hideModal,
    clearState,
  } = useDetachModalRef<TPopconfirmModalState>({ ref });

  function handleCancel() {
    modalState?.onCancel?.();
    hideModal();
  }

  return (
    <DetachModal ref={detachModalRef} onDismiss={clearState}>
      {modalState && (
        <>
          <Text textId={modalState.titleId} variant="titleSection" />
          {modalState.descriptionId && (
            <Text
              textId={modalState.descriptionId}
              variant="textBodySub"
              color="textSecondary"
              mt="s"
            />
          )}
          <PopconfirmButtons
            type={modalState.type ?? 'default'}
            confirmButtonId={modalState.confirmButtonId}
            confirmButtonProps={modalState.confirmButtonProps}
            showCancel={modalState.showCancel}
            cancelButtonId={modalState.cancelButtonId}
            onConfirm={modalState.onConfirm}
            onCancel={handleCancel}
            hideModal={hideModal}
          />
        </>
      )}
    </DetachModal>
  );
}

export default PopconfirmModal;
