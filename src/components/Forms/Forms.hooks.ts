import { FieldValues, useForm as useNativeForm, UseFormReturn } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { TUseFormProps } from './Forms.types';

export function useForm<TFieldValues extends FieldValues>({
  schema,
  ...rest
}: TUseFormProps<TFieldValues>): UseFormReturn<TFieldValues> {
  return useNativeForm<TFieldValues>({
    ...(!!schema && {
      resolver: yupResolver(schema) as never,
    }),
    reValidateMode: 'onChange',
    ...rest,
  });
}
