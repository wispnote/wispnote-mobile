import { TTextInputProps } from 'components/core/TextInput/TextInput.types';

export type TTextAreaInputProps = Omit<TTextInputProps, 'multiline'>;
