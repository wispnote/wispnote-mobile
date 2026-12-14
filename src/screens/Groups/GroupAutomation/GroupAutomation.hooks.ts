import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';

import { TAutomationConditionFormData } from 'components/Forms/AutomationConditionForm/AutomationConditionForm.types';

import {
  useAutomations,
  useCreateAutomation,
  useDeleteAutomation,
  useUpdateAutomation,
} from 'api/automations';
import { NOTE_GROUP_AUTOMATIONS_SIZE } from 'api/automations/automations.constants';
import automationKeys from 'api/automations/automations.queries';
import { useNoteGroupDetail } from 'api/noteGroups';
import { popconfirmRef } from 'App';
import AutomationActionType from 'enums/AutomationActionType';
import { isManualAutomation } from 'helpers/noteGroupRule';
import toaster from 'helpers/toaster';
import { TI18nId, TRequestError } from 'types/common';

import {
  TUseGroupAutomationParams,
  TUseHandleGroupAutomationParams,
} from './GroupAutomation.types';

export function useGroupAutomation({ noteGroupId }: TUseGroupAutomationParams) {
  const {
    data: noteGroup,
    isLoading: isNoteGroupLoading,
    isError: isNoteGroupError,
    refetch: refetchNoteGroup,
  } = useNoteGroupDetail({ options: { noteGroupId } });
  const {
    data: automations,
    isLoading: isAutomationsLoading,
    isError: isAutomationsError,
    refetch: refetchAutomations,
  } = useAutomations({
    options: { requiredGroupId: noteGroupId, size: NOTE_GROUP_AUTOMATIONS_SIZE },
  });

  function refetch() {
    refetchNoteGroup();
    refetchAutomations();
  }

  return {
    noteGroup,
    rule: automations.find(isManualAutomation),
    isLoading: isNoteGroupLoading || isAutomationsLoading,
    isError: isNoteGroupError || isAutomationsError,
    refetch,
  };
}

export function useHandleGroupAutomation({ noteGroupId, rule }: TUseHandleGroupAutomationParams) {
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const [errorMessageId, setErrorMessageId] = useState<TI18nId>();
  const { createAutomation, isPending: isCreating } = useCreateAutomation({
    onSuccess: handleSaveSuccess,
    onError: handleSaveError,
  });
  const { updateAutomation, isPending: isUpdating } = useUpdateAutomation({
    onSuccess: handleSaveSuccess,
    onError: handleSaveError,
  });
  const { deleteAutomation, isPending: isRemoving } = useDeleteAutomation({
    onSuccess: handleRemoveSuccess,
    onError: handleRemoveError,
  });

  function handleSaveSuccess() {
    queryClient.invalidateQueries({ queryKey: automationKeys.all });
    navigation.goBack();
    toaster.success({ titleId: 'screens.groupAutomation.saved' });
  }

  function handleSaveError(error?: TRequestError) {
    setErrorMessageId(error?.data?.errorMessage ?? 'errors.unexpectedError');
  }

  function handleRemoveSuccess() {
    queryClient.invalidateQueries({ queryKey: automationKeys.all });
    navigation.goBack();
    toaster.success({ titleId: 'screens.groupAutomation.removed' });
  }

  function handleRemoveError(error?: TRequestError) {
    toaster.error({ titleId: error?.data?.errorMessage ?? 'errors.unexpectedError' });
  }

  function handleSubmit({ condition }: TAutomationConditionFormData) {
    const nextCondition = condition.trim();

    setErrorMessageId(undefined);

    if (!rule) {
      createAutomation({
        actionType: AutomationActionType.ADD_NOTE_TO_GROUP,
        condition: nextCondition,
        requiredGroupId: noteGroupId,
      });
      return;
    }

    if (nextCondition === rule.condition) {
      navigation.goBack();
      return;
    }

    updateAutomation({ automationId: rule.id, condition: nextCondition });
  }

  function handleRemovePressed() {
    if (!rule) {
      return;
    }

    popconfirmRef.current?.show({
      type: 'danger',
      titleId: 'screens.groupAutomation.remove.title',
      descriptionId: 'screens.groupAutomation.remove.description',
      confirmButtonId: 'button.removeAutomation',
      onConfirm: () => deleteAutomation({ automationId: rule.id }),
    });
  }

  return {
    handleSubmit,
    handleRemovePressed,
    isSaving: isCreating || isUpdating,
    isRemoving,
    errorMessageId,
  };
}
