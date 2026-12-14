import React from 'react';

import { AutomationConditionForm } from 'components/Forms';
import ListErrorContent from 'components/ListErrorContent';
import ListLoadingContent from 'components/ListLoadingContent';

import { TNavigationProps } from 'screens/AppNavigation.types';

import { useGroupAutomation, useHandleGroupAutomation } from './GroupAutomation.hooks';

function GroupAutomation({ route: { params } }: TNavigationProps<'GroupAutomation'>) {
  const { noteGroup, rule, isLoading, isError, refetch } = useGroupAutomation(params);
  const { handleSubmit, handleRemovePressed, isSaving, isRemoving, errorMessageId } =
    useHandleGroupAutomation({ noteGroupId: params.noteGroupId, rule });

  if (isLoading) {
    return <ListLoadingContent />;
  }

  if (isError || !noteGroup) {
    return <ListErrorContent buttonProps={{ labelId: 'button.tryAgain', onPress: refetch }} />;
  }

  return (
    <AutomationConditionForm
      noteGroupTitle={noteGroup.title}
      defaultCondition={rule?.condition}
      onSubmit={handleSubmit}
      loading={isSaving}
      errorMessageId={errorMessageId}
      onRemove={rule ? handleRemovePressed : undefined}
      isRemoving={isRemoving}
    />
  );
}

export default GroupAutomation;
