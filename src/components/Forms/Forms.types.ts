import { FieldValues, UseFormProps } from 'react-hook-form';
import { AnyObjectSchema } from 'yup';

export type TUseFormProps<TFieldValues extends FieldValues> = {
  schema?: AnyObjectSchema;
} & UseFormProps<TFieldValues>;
