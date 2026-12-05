import React, { ReactElement } from 'react';

import FormErrorLabel from 'components/core/FormErrorLabel';
import { FieldTextInput } from 'components/Fields';
import BaseForm from 'components/Forms/BaseForm';
import { useForm } from 'components/Forms/Forms.hooks';
import PageHeader from 'components/PageHeader';

import { FORM_DEFAULT_VALUES, FORM_VALIDATION_SCHEMA } from './RegisterForm.constants';
import { TRegisterFormData, TRegisterFormProps } from './RegisterForm.types';

function RegisterForm({
  onSubmit,
  loading,
  errorMessageId,
  bottomContent,
}: TRegisterFormProps): ReactElement {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TRegisterFormData>({
    schema: FORM_VALIDATION_SCHEMA,
    defaultValues: FORM_DEFAULT_VALUES,
  });

  return (
    <BaseForm
      onSubmit={handleSubmit(onSubmit)}
      submitButtonLabelId="button.createAccount"
      submitButtonProps={{ loading }}>
      <PageHeader titleId="screens.register.title" descriptionId="screens.register.description" />
      <FieldTextInput
        name="email"
        control={control}
        errors={errors}
        labelId="label.email"
        placeholderId="placeholder.email"
        autoCapitalize="none"
        autoComplete="email"
        autoCorrect={false}
        textContentType="emailAddress"
        keyboardType="email-address"
        testID="registerEmailInput"
      />
      <FieldTextInput
        name="password"
        control={control}
        errors={errors}
        labelId="label.password"
        placeholderId="placeholder.newPassword"
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        secureTextEntry
        testID="registerPasswordInput"
      />
      <FieldTextInput
        name="passwordConfirm"
        control={control}
        errors={errors}
        labelId="label.passwordConfirm"
        placeholderId="placeholder.passwordConfirm"
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        secureTextEntry
        testID="registerPasswordConfirmInput"
      />
      {errorMessageId && <FormErrorLabel textId={errorMessageId} mt="none" mb="m" />}
      {bottomContent}
    </BaseForm>
  );
}

export default RegisterForm;
