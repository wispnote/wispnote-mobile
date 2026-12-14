import { TButtonProps } from 'components/core/Button/Button.types';

import {
  TDetachModalHandle,
  TUseDetachModalRefParams,
} from 'hooks/useDetachModalRef/useDetachModalRef.types';
import { TI18nId } from 'types/common';

export type TPopconfirmVariant = 'danger' | 'default';

export type TPopconfirmModalState = {
  type?: TPopconfirmVariant;
  titleId: TI18nId;
  descriptionId?: TI18nId;
  confirmButtonId?: TI18nId;
  confirmButtonProps?: Omit<TButtonProps, 'labelId' | 'onPress'>;
  onConfirm?: () => Promise<void> | void;
  showCancel?: boolean;
  cancelButtonId?: TI18nId;
  onCancel?: () => void;
};

export type TPopconfirmModalRef = TDetachModalHandle<TPopconfirmModalState>;

export type TPopconfirmModalProps = TUseDetachModalRefParams<TPopconfirmModalState>;

export type TPopconfirmButtonsProps = {
  type: TPopconfirmVariant;
  hideModal: () => void;
} & Pick<
  TPopconfirmModalState,
  'confirmButtonId' | 'confirmButtonProps' | 'onConfirm' | 'showCancel' | 'cancelButtonId'
> &
  Required<Pick<TPopconfirmModalState, 'onCancel'>>;
