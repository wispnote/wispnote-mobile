import React, { ReactElement } from 'react';

import FormErrorLabel from 'components/core/FormErrorLabel';
import { FieldTextInput } from 'components/Fields';
import BaseForm from 'components/Forms/BaseForm';
import { useForm } from 'components/Forms/Forms.hooks';
import PageHeader from 'components/PageHeader';

import { VERIFICATION_CODE_LENGTH } from 'constants/validation';

import { FORM_DEFAULT_VALUES, FORM_VALIDATION_SCHEMA } from './VerifyEmailForm.constants';
import { TVerifyEmailFormData, TVerifyEmailFormProps } from './VerifyEmailForm.types';

function VerifyEmailForm({
  email,
  onSubmit,
  loading,
  errorMessageId,
  bottomContent,
}: TVerifyEmailFormProps): ReactElement {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TVerifyEmailFormData>({
    schema: FORM_VALIDATION_SCHEMA,
    defaultValues: FORM_DEFAULT_VALUES,
  });

  return (
    <BaseForm
      onSubmit={handleSubmit(onSubmit)}
      submitButtonLabelId="button.verify"
      submitButtonProps={{ loading }}>
      <PageHeader
        titleId="screens.verifyEmail.title"
        descriptionId="screens.verifyEmail.description"
        descriptionProps={{ values: { email } }}
      />
      <FieldTextInput
        name="code"
        control={control}
        errors={errors}
        labelId="label.verificationCode"
        placeholderId="placeholder.verificationCode"
        keyboardType="number-pad"
        autoComplete="one-time-code"
        textContentType="oneTimeCode"
        maxLength={VERIFICATION_CODE_LENGTH}
        testID="verifyEmailCodeInput"
      />
      {errorMessageId && <FormErrorLabel textId={errorMessageId} mt="none" mb="m" />}
      {bottomContent}
    </BaseForm>
  );
}

export default VerifyEmailForm;
