import { useImperativeHandle, useRef, useState } from 'react';
import { Keyboard } from 'react-native';

import { TDetachModalRef } from 'components/core/DetachModal/DetachModal.types';

import { TUseDetachModalRefParams } from './useDetachModalRef.types';

function useDetachModalRef<T>({ ref }: TUseDetachModalRefParams<T>) {
  const detachModalRef = useRef<TDetachModalRef>(null);
  const [state, setState] = useState<T>();

  useImperativeHandle(ref, () => ({ show: showModal, hide: hideModal }), []);

  function showModal(params?: T) {
    Keyboard.dismiss();
    setState(params);
    detachModalRef.current?.present();
  }

  function hideModal() {
    detachModalRef.current?.dismiss();
  }

  function clearState() {
    setState(undefined);
  }

  return {
    detachModalRef,
    state,
    showModal,
    hideModal,
    clearState,
  };
}

export default useDetachModalRef;
