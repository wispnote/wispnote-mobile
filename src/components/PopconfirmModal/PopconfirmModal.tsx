import React, { useImperativeHandle, useRef, useState } from 'react';

import DetachModal from 'components/core/DetachModal';
import { TDetachModalRef } from 'components/core/DetachModal/DetachModal.types';
import Text from 'components/core/Text';

import { TPopconfirmModalProps, TPopconfirmModalState } from './PopconfirmModal.types';
import PopconfirmButtons from './views/PopconfirmButtons';

function PopconfirmModal({ ref }: TPopconfirmModalProps) {
  const detachModalRef = useRef<TDetachModalRef>(null);
  const [modalState, setModalState] = useState<TPopconfirmModalState>();

  useImperativeHandle(ref, () => ({ show: showModal, hide: hideModal }), []);

  function showModal(state: TPopconfirmModalState) {
    setModalState(state);
    detachModalRef.current?.present();
  }

  function hideModal() {
    detachModalRef.current?.dismiss();
  }

  function handleDismiss() {
    setModalState(undefined);
  }

  function handleCancel() {
    modalState?.onCancel?.();
    hideModal();
  }

  return (
    <DetachModal ref={detachModalRef} onDismiss={handleDismiss}>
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
