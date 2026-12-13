import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';

import { TNoteGroupFormData } from 'components/Forms/NoteGroupForm/NoteGroupForm.types';

import { useCreateNoteGroup } from 'api/noteGroups';
import noteGroupKeys from 'api/noteGroups/noteGroups.queries';
import toaster from 'helpers/toaster';
import { TI18nId, TRequestError } from 'types/common';

function useHandleCreateNoteGroup() {
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const [errorMessageId, setErrorMessageId] = useState<TI18nId>();
  const { createNoteGroup, isPending } = useCreateNoteGroup({
    onSuccess: handleCreateSuccess,
    onError: handleCreateError,
  });

  function handleCreateSuccess() {
    queryClient.invalidateQueries({ queryKey: noteGroupKeys.list() });
    navigation.goBack();
    toaster.success({ titleId: 'screens.groupCreate.created' });
  }

  function handleCreateError(error?: TRequestError) {
    setErrorMessageId(error?.data?.errorMessage ?? 'errors.unexpectedError');
  }

  function handleSubmit({ title, description }: TNoteGroupFormData) {
    setErrorMessageId(undefined);
    createNoteGroup({ title: title.trim(), description: description.trim() || undefined });
  }

  return {
    handleSubmit,
    isPending,
    errorMessageId,
  };
}

export default useHandleCreateNoteGroup;
