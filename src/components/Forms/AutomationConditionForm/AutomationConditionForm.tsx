import React, { ReactElement } from 'react';

import FormErrorLabel from 'components/core/FormErrorLabel';
import Text from 'components/core/Text';
import DangerCardButton from 'components/DangerCardButton';
import { FieldTextInput } from 'components/Fields';
import BaseForm from 'components/Forms/BaseForm';
import { useAutoFocus, useForm } from 'components/Forms/Forms.hooks';

import {
  AUTOMATION_CONDITION_MAX_LENGTH,
  FORM_VALIDATION_SCHEMA,
} from './AutomationConditionForm.constants';
import {
  TAutomationConditionFormData,
  TAutomationConditionFormProps,
} from './AutomationConditionForm.types';

function AutomationConditionForm({
  noteGroupTitle,
  defaultCondition = '',
  onSubmit,
  loading,
  errorMessageId,
  onRemove,
  isRemoving = false,
}: TAutomationConditionFormProps): ReactElement {
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<TAutomationConditionFormData>({
    schema: FORM_VALIDATION_SCHEMA,
    defaultValues: { condition: defaultCondition },
  });

  useAutoFocus({ name: 'condition', setFocus });

  return (
    <BaseForm
      onSubmit={handleSubmit(onSubmit)}
      submitButtonLabelId="button.save"
      submitButtonProps={{ loading, disabled: isRemoving }}>
      <FieldTextInput
        name="condition"
        control={control}
        errors={errors}
        labelId="label.automationCondition"
        placeholderId="placeholder.automationCondition"
        maxLength={AUTOMATION_CONDITION_MAX_LENGTH}
        autoCapitalize="none"
        marginBottom="s"
        testID="automationConditionInput"
      />
      <Text
        textId="screens.groupAutomation.hint"
        values={{ group: noteGroupTitle }}
        variant="textBodySub"
        color="textSecondary"
        mb="l"
      />
      {errorMessageId && <FormErrorLabel textId={errorMessageId} mt="none" mb="m" />}
      {onRemove && (
        <DangerCardButton
          labelId="button.removeAutomation"
          onPress={onRemove}
          disabled={loading || isRemoving}
          testID="removeAutomationButton"
        />
      )}
    </BaseForm>
  );
}

export default AutomationConditionForm;
