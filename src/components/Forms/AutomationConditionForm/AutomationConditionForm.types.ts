import { TI18nId } from 'types/common';

export type TAutomationConditionFormData = {
  condition: string;
};

export type TAutomationConditionFormProps = {
  noteGroupTitle: string;
  defaultCondition?: string;
  onSubmit: (values: TAutomationConditionFormData) => void;
  loading: boolean;
  errorMessageId?: TI18nId;
  onRemove?: () => void;
  isRemoving?: boolean;
};
