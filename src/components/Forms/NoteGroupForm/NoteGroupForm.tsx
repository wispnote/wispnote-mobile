import React, { ReactElement } from 'react';

import FormErrorLabel from 'components/core/FormErrorLabel';
import { FieldTextAreaInput, FieldTextInput } from 'components/Fields';
import BaseForm from 'components/Forms/BaseForm';
import { useAutoFocus, useForm } from 'components/Forms/Forms.hooks';

import {
  FORM_DEFAULT_VALUES,
  FORM_VALIDATION_SCHEMA,
  NOTE_GROUP_DESCRIPTION_MAX_LENGTH,
  NOTE_GROUP_TITLE_MAX_LENGTH,
} from './NoteGroupForm.constants';
import { TNoteGroupFormData, TNoteGroupFormProps } from './NoteGroupForm.types';

function NoteGroupForm({ onSubmit, loading, errorMessageId }: TNoteGroupFormProps): ReactElement {
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<TNoteGroupFormData>({
    schema: FORM_VALIDATION_SCHEMA,
    defaultValues: FORM_DEFAULT_VALUES,
  });

  useAutoFocus({ name: 'title', setFocus });

  function handleTitleSubmitEditing() {
    setFocus('description');
  }

  return (
    <BaseForm
      onSubmit={handleSubmit(onSubmit)}
      submitButtonLabelId="button.createGroup"
      submitButtonProps={{ loading }}>
      <FieldTextInput
        name="title"
        control={control}
        errors={errors}
        labelId="label.name"
        placeholderId="placeholder.noteGroupTitle"
        maxLength={NOTE_GROUP_TITLE_MAX_LENGTH}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={handleTitleSubmitEditing}
        testID="noteGroupTitleInput"
      />
      <FieldTextAreaInput
        name="description"
        control={control}
        errors={errors}
        labelId="label.description"
        placeholderId="placeholder.noteGroupDescription"
        maxLength={NOTE_GROUP_DESCRIPTION_MAX_LENGTH}
        testID="noteGroupDescriptionInput"
      />
      {errorMessageId && <FormErrorLabel textId={errorMessageId} mt="none" mb="m" />}
    </BaseForm>
  );
}

export default NoteGroupForm;
