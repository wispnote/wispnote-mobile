import { useNavigation } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';

import { useDeleteNoteGroup, useNoteGroupDetail } from 'api/noteGroups';
import noteGroupKeys from 'api/noteGroups/noteGroups.queries';
import { useNotes } from 'api/notes';
import noteKeys from 'api/notes/notes.queries';
import { useSources } from 'api/sources';
import { popconfirmRef } from 'App';
import { NOTE_SOURCES_SIZE } from 'constants/notes';
import getNotesWithSources from 'helpers/getNotesWithSources';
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
