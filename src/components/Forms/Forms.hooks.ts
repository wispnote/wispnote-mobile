import { useEffect } from 'react';
import { FieldValues, useForm as useNativeForm, UseFormReturn } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { TRootStackParams } from 'screens/AppNavigation.types';

import { TUseAutoFocusParams, TUseFormProps } from './Forms.types';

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

export function useAutoFocus<TFieldValues extends FieldValues>({
  name,
  setFocus,
}: TUseAutoFocusParams<TFieldValues>) {
  const navigation = useNavigation<NativeStackNavigationProp<TRootStackParams>>();

  useEffect(
    () =>
      navigation.addListener('transitionEnd', (event) => {
        if (!event.data.closing) {
          setFocus(name);
        }
      }),
    []
  );
}
