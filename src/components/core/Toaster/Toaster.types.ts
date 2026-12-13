import { FC, ReactNode, Ref } from 'react';

import { TTextProps } from 'components/core/Text/Text.types';

import { TThemeColorKey } from 'theme/theme.types';
import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

export type TToasterVariants = 'error' | 'warning' | 'success' | 'natural';

export type TToasterContentProps = {
  variant: TToasterVariants;
  titleId: TI18nId;
  titleProps?: TTextProps;
  descriptionId?: TI18nId;
  descriptionProps?: TTextProps;
  icon?: FC<TIconProps>;
};

export type TToasterState = {
  duration?: number;
} & TToasterContentProps;

export type TToasterRef = {
  show: (state: TToasterState) => void;
};

export type TToasterProps = {
  ref?: Ref<TToasterRef>;
};

export type TToasterContainerProps = {
  variant: TToasterVariants;
  children: ReactNode;
};

export type TToasterStyleProperties =
  | 'containerColor'
  | 'containerFallbackColor'
  | 'fallbackContentColor'
  | 'iconBackgroundColor'
  | 'iconBorderColor';

export type TToasterVariantMap = Record<
  TToasterVariants,
  Record<TToasterStyleProperties, TThemeColorKey>
>;

export type TUseSlidingAnimationParams = {
  toasterHeight: number;
};

export type TUseToasterTimerParams = {
  toaster?: TToasterState;
  isPaused: boolean;
  onFinish: () => void;
};
