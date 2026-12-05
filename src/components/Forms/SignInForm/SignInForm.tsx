import React, { ReactElement } from 'react';

import FormErrorLabel from 'components/core/FormErrorLabel';
import { FieldTextInput } from 'components/Fields';
import BaseForm from 'components/Forms/BaseForm';
import { useForm } from 'components/Forms/Forms.hooks';
import PageHeader from 'components/PageHeader';

import { FORM_DEFAULT_VALUES, FORM_VALIDATION_SCHEMA } from './SignInForm.constants';
import { TSignInFormData, TSignInFormProps } from './SignInForm.types';

function SignInForm({
  onSubmit,
  loading,
  errorMessageId,
  bottomContent,
}: TSignInFormProps): ReactElement {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TSignInFormData>({
    schema: FORM_VALIDATION_SCHEMA,
    defaultValues: FORM_DEFAULT_VALUES,
  });

  return (
    <BaseForm
      onSubmit={handleSubmit(onSubmit)}
      submitButtonLabelId="button.signIn"
      submitButtonProps={{ loading }}>
      <PageHeader titleId="screens.signIn.title" descriptionId="screens.signIn.description" />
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
        testID="signInEmailInput"
      />
      <FieldTextInput
        name="password"
        control={control}
        errors={errors}
        labelId="label.password"
        placeholderId="placeholder.password"
        autoCapitalize="none"
        autoComplete="current-password"
        textContentType="password"
        secureTextEntry
        testID="signInPasswordInput"
      />
      {errorMessageId && <FormErrorLabel textId={errorMessageId} mt="none" mb="m" />}
      {bottomContent}
    </BaseForm>
  );
}

export default SignInForm;
