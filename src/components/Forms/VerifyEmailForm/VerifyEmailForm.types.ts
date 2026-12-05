import { ReactNode } from 'react';

import { TI18nId } from 'types/common';

export type TVerifyEmailFormData = {
  code: string;
};

export type TVerifyEmailFormProps = {
  email: string;
  onSubmit: (values: TVerifyEmailFormData) => void;
  loading: boolean;
  errorMessageId?: TI18nId;
  bottomContent?: ReactNode;
};
