import { FieldValues, Path, UseFormProps, UseFormSetFocus } from 'react-hook-form';
import { AnyObjectSchema } from 'yup';

export type TUseFormProps<TFieldValues extends FieldValues> = {
  schema?: AnyObjectSchema;
} & UseFormProps<TFieldValues>;

export type TUseAutoFocusParams<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>;
  setFocus: UseFormSetFocus<TFieldValues>;
};
