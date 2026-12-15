import { useState } from 'react';
import { Keyboard } from 'react-native';

import { useDeleteAccount } from 'api/auth';
import { popconfirmRef } from 'App';
import toaster from 'helpers/toaster';
import useSignOut from 'hooks/useSignOut';
import { TI18nId, TRequestError } from 'types/common';

function useHandleDeleteAccount() {
  const { signOut } = useSignOut();
  const [errorMessageId, setErrorMessageId] = useState<TI18nId>();
  const { deleteAccount, isPending } = useDeleteAccount({
    onSuccess: handleDeleteSuccess,
    onError: handleDeleteError,
  });

  async function handleDeleteSuccess() {
    await signOut();
    toaster.success({ titleId: 'screens.deleteAccount.deleted' });
  }

  function handleDeleteError(error?: TRequestError) {
    setErrorMessageId(error?.data?.errorMessage ?? 'errors.unexpectedError');
  }

  function handleSubmit() {
    Keyboard.dismiss();
    setErrorMessageId(undefined);
    popconfirmRef.current?.show({
      type: 'danger',
      titleId: 'screens.deleteAccount.confirm.title',
      descriptionId: 'screens.deleteAccount.confirm.description',
      confirmButtonId: 'button.deleteAccountForever',
      cancelButtonId: 'button.keepAccount',
      onConfirm: () => deleteAccount(),
    });
  }

  return {
    handleSubmit,
    isPending,
    errorMessageId,
  };
}

export default useHandleDeleteAccount;
