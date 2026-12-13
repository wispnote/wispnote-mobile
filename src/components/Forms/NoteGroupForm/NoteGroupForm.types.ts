import { TI18nId } from 'types/common';

export type TNoteGroupFormData = {
  title: string;
  description: string;
};

export type TNoteGroupFormProps = {
  onSubmit: (values: TNoteGroupFormData) => void;
  loading: boolean;
  errorMessageId?: TI18nId;
};
