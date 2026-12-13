import { FlashListProps } from '@shopify/flash-list';

import { TSpacing, TThemeColorKey } from 'theme/theme.types';

export type TFlashListProps<T> = {
  headerListenerActivated?: boolean;
  backgroundColor?: TThemeColorKey;
  paddingHorizontal?: keyof TSpacing;
  paddingTop?: keyof TSpacing;
  paddingBottom?: keyof TSpacing;
  navigationOffsetActivated?: boolean;
} & Omit<FlashListProps<T>, 'contentContainerStyle'>;

export type TFlashListBaseProps<T> = Omit<TFlashListProps<T>, 'headerListenerActivated'>;
