import { TButtonVariants } from 'components/core/Button/Button.types';

import { TPopconfirmVariant } from './PopconfirmModal.types';

export function getDefaultConfirmButtonVariant(type: TPopconfirmVariant): TButtonVariants {
  return type === 'danger' ? 'error' : 'primary';
}
