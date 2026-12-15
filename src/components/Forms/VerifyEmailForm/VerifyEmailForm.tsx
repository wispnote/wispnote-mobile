import React, { ReactElement, useEffect } from 'react';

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
  onResend,
  loading,
  resendLoading = false,
  resendDisabled = false,
  isCodeExpired = false,
  errorMessageId,
  bottomContent,
}: TVerifyEmailFormProps): ReactElement {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TVerifyEmailFormData>({
    schema: FORM_VALIDATION_SCHEMA,
    defaultValues: FORM_DEFAULT_VALUES,
  });

  useEffect(() => {
    if (isCodeExpired) {
      reset(FORM_DEFAULT_VALUES);
    }
  }, [isCodeExpired]);

  return (
    <BaseForm
      onSubmit={isCodeExpired ? onResend : handleSubmit(onSubmit)}
      submitButtonLabelId={isCodeExpired ? 'button.resendCode' : 'button.verify'}
      submitButtonProps={
        isCodeExpired ? { loading: resendLoading, disabled: resendDisabled } : { loading }
      }>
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
        editable={!isCodeExpired}
        testID="verifyEmailCodeInput"
      />
      {errorMessageId && <FormErrorLabel textId={errorMessageId} mt="none" mb="m" />}
      {bottomContent}
    </BaseForm>
  );
}

export default VerifyEmailForm;
