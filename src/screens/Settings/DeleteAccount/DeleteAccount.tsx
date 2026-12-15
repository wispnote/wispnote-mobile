import React from 'react';

import FormErrorLabel from 'components/core/FormErrorLabel';
import { FieldTextInput } from 'components/Fields';
import { BaseForm, useForm } from 'components/Forms';
import PageHeader from 'components/PageHeader';

import { useMember } from 'api/auth';

import { FORM_DEFAULT_VALUES, FORM_VALIDATION_SCHEMA } from './DeleteAccount.constants';
import useHandleDeleteAccount from './DeleteAccount.hooks';
import { TDeleteAccountFormData } from './DeleteAccount.types';
import DeleteAccountConsequences from './views/DeleteAccountConsequences';

function DeleteAccount() {
  const { data: member } = useMember();
  const { handleSubmit: handleDeleteSubmit, isPending, errorMessageId } = useHandleDeleteAccount();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TDeleteAccountFormData>({
    schema: FORM_VALIDATION_SCHEMA,
    defaultValues: FORM_DEFAULT_VALUES,
  });

  return (
    <BaseForm
      onSubmit={handleSubmit(handleDeleteSubmit)}
      submitButtonLabelId="button.deleteAccount"
      submitButtonProps={{ variant: 'error', loading: isPending }}>
      <PageHeader
        titleId="screens.deleteAccount.heading"
        descriptionId="screens.deleteAccount.description"
        descriptionProps={{ values: { email: member?.email } }}
      />
      <DeleteAccountConsequences />
      <FieldTextInput
        name="confirmation"
        control={control}
        errors={errors}
        labelId="label.deleteAccountConfirmation"
        placeholderId="placeholder.deleteAccountConfirmation"
        autoCapitalize="characters"
        autoCorrect={false}
        spellCheck={false}
        testID="deleteAccountConfirmationInput"
      />
      {errorMessageId && <FormErrorLabel textId={errorMessageId} mt="none" mb="m" />}
    </BaseForm>
  );
}

export default DeleteAccount;
