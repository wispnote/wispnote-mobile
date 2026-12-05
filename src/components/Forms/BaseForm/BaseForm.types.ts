import { BaseSyntheticEvent, ReactNode } from 'react';

import { TButtonProps } from 'components/core/Button/Button.types';
import { TScrollViewProps } from 'components/ScrollView/ScrollView.types';

import { TI18nId } from 'types/common';

export type TBaseFormProps = {
  children: ReactNode;
  onSubmit?: (e?: BaseSyntheticEvent) => Promise<void> | void;
  submitButtonLabelId?: TI18nId;
  submitButtonProps?: Omit<TButtonProps, 'labelId' | 'onPress'>;
  scrollViewProps?: Omit<TScrollViewProps, 'children'>;
  buttonStickyContent?: ReactNode;
  isSubmitButtonVisible?: boolean;
};
