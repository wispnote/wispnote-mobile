import { ComponentRef, Ref } from 'react';
import { TextInput as NativeTextInput, TextInputProps as NativeTextInputProps } from 'react-native';

import { TI18nId } from 'types/common';

export type TTextInputProps = {
  ref?: Ref<ComponentRef<typeof NativeTextInput>>;
  labelId: TI18nId;
  placeholderId?: TI18nId;
  hasError?: boolean;
} & Omit<NativeTextInputProps, 'placeholder'>;

export type TTextInputGetBorderColorParams = {
  hasError: boolean;
  isFocused: boolean;
};
