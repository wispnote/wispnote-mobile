import { ReactNode } from 'react';

import { TI18nId } from 'types/common';

export type TRegisterFormData = {
  email: string;
  password: string;
  passwordConfirm: string;
};

export type TRegisterFormProps = {
  onSubmit: (values: TRegisterFormData) => void;
  loading: boolean;
  errorMessageId?: TI18nId;
  bottomContent?: ReactNode;
};
