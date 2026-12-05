import { PressableProps } from 'react-native';

import { TTextProps } from 'components/core/Text/Text.types';

import { TI18nId } from 'types/common';

export type TTextLinkProps = {
  labelId: TI18nId;
  labelValues?: TTextProps['values'];
  labelProps?: TTextProps;
  loading?: boolean;
} & PressableProps;
