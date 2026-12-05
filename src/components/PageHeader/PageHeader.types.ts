import { TTextProps } from 'components/core/Text/Text.types';

import { TSpacing } from 'theme/theme.types';
import { TI18nId } from 'types/common';

export type TPageHeaderProps = {
  titleId: TI18nId;
  titleProps?: TTextProps;
  descriptionId?: TI18nId;
  descriptionProps?: TTextProps;
  mb?: keyof TSpacing;
};
