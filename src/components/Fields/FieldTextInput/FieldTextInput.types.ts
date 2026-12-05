import { Control, FieldErrors, FieldValues, Path } from 'react-hook-form';

import { TTextInputProps } from 'components/core/TextInput/TextInput.types';

import { TSpacing } from 'theme/theme.types';

export type TFieldTextInputProps<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  errors: FieldErrors<TFieldValues>;
  marginBottom?: keyof TSpacing;
  hideErrorMessage?: boolean;
} & Omit<TTextInputProps, 'hasError' | 'ref' | 'value' | 'onChangeText' | 'defaultValue'>;
