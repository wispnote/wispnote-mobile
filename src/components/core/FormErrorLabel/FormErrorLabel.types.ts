import { TBoxProps } from 'components/core/Box/Box.types';
import { TTextProps } from 'components/core/Text/Text.types';

import { TI18nId } from 'types/common';

export type TFormErrorLabelProps = {
  textId: TI18nId;
  textProps?: TTextProps;
} & TBoxProps;
