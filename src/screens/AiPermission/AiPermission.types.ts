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

export type TAiPermissionProgressState = 'done' | 'active' | 'pending';

export type TAiPermissionProgressProps = {
  activeIndex: number;
};

export type TAiPermissionProgressBarProps = {
  state: TAiPermissionProgressState;
  isLast: boolean;
};

export type TAiPermissionSlideProps = {
  slide: TAiPermissionSlide;
  isActive: boolean;
  width: number;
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
  onNext: () => void;
};
