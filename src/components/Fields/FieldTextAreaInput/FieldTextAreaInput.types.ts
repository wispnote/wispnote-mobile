import { Control, FieldErrors, FieldValues, Path } from 'react-hook-form';

import { TTextAreaInputProps } from 'components/core/TextAreaInput/TextAreaInput.types';
import { TSpacing } from 'theme/theme.types';

export type TFieldTextAreaInputProps<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  errors: FieldErrors<TFieldValues>;
  marginBottom?: keyof TSpacing;
  hideErrorMessage?: boolean;
} & Omit<TTextAreaInputProps, 'hasError' | 'ref' | 'value' | 'onChangeText' | 'defaultValue'>;
