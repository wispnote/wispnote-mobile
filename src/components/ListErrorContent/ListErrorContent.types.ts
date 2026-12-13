import { TButtonProps } from 'components/core/Button/Button.types';

import { TI18nId } from 'types/common';

export type TListErrorContentProps = {
  titleId?: TI18nId;
  descriptionId?: TI18nId;
  buttonProps?: TButtonProps;
};
