import { ReactNode } from 'react';

import { TI18nId } from 'types/common';

export type TSignInFormData = {
  email: string;
  password: string;
};

export type TSignInFormProps = {
  onSubmit: (values: TSignInFormData) => void;
  loading: boolean;
  errorMessageId?: TI18nId;
  bottomContent?: ReactNode;
};
