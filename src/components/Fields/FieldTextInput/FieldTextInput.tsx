import React from 'react';
import { Controller, FieldValues, Path, UseControllerReturn } from 'react-hook-form';
import { get } from 'lodash';

import Box from 'components/core/Box';
import FormErrorLabel from 'components/core/FormErrorLabel';
import TextInput from 'components/core/TextInput';

import { TI18nId } from 'types/common';

import { TFieldTextInputProps } from './FieldTextInput.types';

function FieldTextInput<TFieldValues extends FieldValues>({
  name,
  control,
  errors,
  marginBottom = 'm',
  hideErrorMessage = false,
  ...rest
}: TFieldTextInputProps<TFieldValues>) {
  const errorMessageId = get(errors, name)?.message as TI18nId | undefined;

  function handleRender({ field }: UseControllerReturn<TFieldValues, Path<TFieldValues>>) {
    const { ref, onChange, onBlur, value } = field;

    return (
      <TextInput
        ref={ref}
        value={value}
        onChangeText={onChange}
        onBlur={onBlur}
        hasError={!!errorMessageId}
        {...rest}
      />
    );
  }

  return (
    <Box marginBottom={marginBottom}>
      <Controller name={name} control={control} render={handleRender} />
      {!hideErrorMessage && errorMessageId && <FormErrorLabel textId={errorMessageId} />}
    </Box>
  );
}

export default FieldTextInput;
