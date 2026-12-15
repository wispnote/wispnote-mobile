import { FC } from 'react';
import { GestureResponderEvent } from 'react-native';

import { TThemeColorKey } from 'theme/theme.types';
import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

export type TAiPermissionVisual = 'notes' | 'groups' | 'ask';

export type TAiPermissionSlide = {
  visual: TAiPermissionVisual;
  titleId: TI18nId;
  descriptionId: TI18nId;
};

export type TAiPermissionNote = {
  titleId: TI18nId;
  groupId: TI18nId;
  icon: FC<TIconProps>;
  color: TThemeColorKey;
};

export type TAiPermissionProgressProps = {
  activeIndex: number;
  onFinish: () => void;
};

export type TAiPermissionProgressBarProps = {
  isFilled: boolean;
  isActive: boolean;
  onFinish: () => void;
};

export type TAiPermissionSlideProps = {
  slide: TAiPermissionSlide;
  onPress: (event: GestureResponderEvent) => void;
};

export type TAiPermissionNotesProps = {
  hasGroups: boolean;
};

export type TAiPermissionNoteRowProps = {
  note: TAiPermissionNote;
  hasGroup: boolean;
  index: number;
};

export type TAiPermissionActionsProps = {
  isLastSlide: boolean;
  isUpdating: boolean;
  isAllowing: boolean;
  isDeclining: boolean;
  onNext: () => void;
  onAllow: () => void;
  onNotNow: () => void;
};
