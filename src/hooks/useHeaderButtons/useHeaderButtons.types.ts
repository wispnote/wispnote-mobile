import { FC, ReactElement } from 'react';
import { ImageSourcePropType } from 'react-native';

import { TGlassTintColor } from 'constants/glass';
import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

import { THeaderIconKey } from './useHeaderButtons.constants';

export type THeaderIcon = {
  source: ImageSourcePropType;
  SVGIcon: FC<TIconProps>;
  labelId: TI18nId;
  testID: string;
};

type THeaderButtonBase = {
  type: 'button';
  onPress: () => void;
  variant?: 'plain' | 'done' | 'prominent';
  tintColor?: TGlassTintColor;
  badge?: number;
  hidesSharedBackground?: boolean;
  sharesBackground?: boolean;
  disabled?: boolean;
};

export type THeaderIconButtonSpec = THeaderButtonBase & { icon: THeaderIconKey; labelId?: never };

export type THeaderLabelButtonSpec = THeaderButtonBase & { labelId: TI18nId; icon?: never };

export type THeaderCustomSpec = {
  type: 'custom';
  element: ReactElement;
  hidesSharedBackground?: boolean;
};

export type THeaderItemSpec = THeaderIconButtonSpec | THeaderLabelButtonSpec | THeaderCustomSpec;

export type THeaderFallbackButtonsProps = {
  specs: THeaderItemSpec[];
};

export type THeaderGlassButtonProps = {
  labelId: TI18nId;
  tintColor?: TGlassTintColor;
  onPress: () => void;
  disabled?: boolean;
};
