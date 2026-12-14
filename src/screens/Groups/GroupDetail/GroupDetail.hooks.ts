import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';

import { useAutomations, useToggleAutomation } from 'api/automations';
import { NOTE_GROUP_AUTOMATIONS_SIZE } from 'api/automations/automations.constants';
import automationKeys from 'api/automations/automations.queries';
import { useDeleteNoteGroup, useNoteGroupDetail } from 'api/noteGroups';
import noteGroupKeys from 'api/noteGroups/noteGroups.queries';
import { useNotes } from 'api/notes';
import noteKeys from 'api/notes/notes.queries';
import { useSources } from 'api/sources';
import { popconfirmRef } from 'App';
import { NOTE_SOURCES_SIZE } from 'constants/notes';
import getNotesWithSources from 'helpers/getNotesWithSources';
import { getNoteGroupRule, isManualAutomation } from 'helpers/noteGroupRule';
import toaster from 'helpers/toaster';
import { TRequestError } from 'types/common';

import { GROUP_NOTES_SIZE } from './GroupDetail.constants';
import { TUseGroupDetailParams } from './GroupDetail.types';

export function useGroupDetail({ noteGroupId }: TUseGroupDetailParams) {
  const {
    data: noteGroup,
    isLoading,
    isError,
    refetch,
  } = useNoteGroupDetail({ options: { noteGroupId } });
  const { data: notes, isLoading: isNotesLoading } = useNotes({
    options: { noteGroupId, size: GROUP_NOTES_SIZE },
  });
  const { data: sources } = useSources({ options: { size: NOTE_SOURCES_SIZE } });

  return {
    noteGroup,
    notes: getNotesWithSources(notes, sources),
    isNotesLoading,
    isLoading,
    isError,
    refetch,
  };
}

export function useHandleDeleteNoteGroup({ noteGroupId }: TUseGroupDetailParams) {
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const { deleteNoteGroup, isPending: isDeleting } = useDeleteNoteGroup({
    onSuccess: handleDeleteSuccess,
    onError: handleDeleteError,
  });

  function handleDeleteSuccess() {
    queryClient.invalidateQueries({ queryKey: noteGroupKeys.list() });
    queryClient.invalidateQueries({ queryKey: noteKeys.details() });
    queryClient.invalidateQueries({ queryKey: automationKeys.all });
    navigation.goBack();
    toaster.success({ titleId: 'screens.groupDetail.deleted' });
  }

  function handleDeleteError(error?: TRequestError) {
    toaster.error({ titleId: error?.data?.errorMessage ?? 'errors.unexpectedError' });
  }

  function handleDeletePressed() {
    popconfirmRef.current?.show({
      type: 'danger',
      titleId: 'screens.groupDetail.delete.title',
      descriptionId: 'screens.groupDetail.delete.description',
      confirmButtonId: 'button.deleteGroup',
      onConfirm: () => deleteNoteGroup({ noteGroupId }),
    });
  }

  return {
    handleDeletePressed,
    isDeleting,
  };
}

export function useGroupDetailAutomation({ noteGroupId }: TUseGroupDetailParams) {
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const [pendingEnabled, setPendingEnabled] = useState<boolean>();
  const { data: automations, isLoading } = useAutomations({
    options: { requiredGroupId: noteGroupId, size: NOTE_GROUP_AUTOMATIONS_SIZE },
  });
  const { toggleAutomation, isPending: isToggling } = useToggleAutomation({
    onSuccess: handleToggleSuccess,
    onError: handleToggleError,
  });
  const rule = getNoteGroupRule(automations);

  async function handleToggleSuccess() {
    await queryClient.invalidateQueries({ queryKey: automationKeys.all });
    setPendingEnabled(undefined);
  }

  function handleToggleError(error?: TRequestError) {
    setPendingEnabled(undefined);
    toaster.error({ titleId: error?.data?.errorMessage ?? 'errors.unexpectedError' });
  }

  function handleToggle(enabled: boolean) {
    if (!rule) {
      return;
    }

    setPendingEnabled(enabled);
    toggleAutomation({ automationId: rule.id, enabled });
  }

  function handleEditPressed() {
    navigation.navigate('GroupAutomation', { noteGroupId });
  }

  return {
    rule,
    isRuleEnabled: pendingEnabled ?? rule?.enabled ?? false,
    isRuleEditable: !rule || isManualAutomation(rule),
    hasOpenAutomation: automations.some(({ enabled }) => enabled),
    isAutomationLoading: isLoading,
    isToggling,
    handleToggle,
    handleEditPressed,
  };
}
