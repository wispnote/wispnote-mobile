import { FC, ReactNode } from 'react';
import { TFunction } from 'i18next';

import { TNoteGroup, TNoteGroupReference } from 'api/noteGroups/noteGroups.types';
import { TNote, TNoteDetail } from 'api/notes/notes.types';
import { TSource } from 'api/sources/sources.types';
import { TThemeColorKey } from 'theme/theme.types';
import { TI18nId } from 'types/common';
import { TIconProps } from 'types/icon';

export type TUseNoteDetailParams = {
  noteId: string;
};

export type TUseHandleUserNoteParams = {
  note: TNote;
};

export type TUseHandleNoteGroupsParams = {
  note: TNoteDetail;
};

export type TNoteDetailGroupItem = {
  noteGroup: TNoteGroupReference;
  noteCount?: number;
  hasOpenAutomation: boolean;
};

export type TGetSelectableNoteGroupsParams = {
  note: TNoteDetail;
  noteGroups: TNoteGroup[];
};

export type TGetNoteDetailGroupItemsParams = TGetSelectableNoteGroupsParams & {
  openAutomationGroupIds: string[];
};

export type TGetNoteSourceSubtitleParams = {
  note: TNote;
  sourceLabel: string;
  t: TFunction;
};

export type TGetNoteGroupSubtitleParams = {
  groupLabel: string;
  automationLabel?: string;
};

export type TNoteDetailContentProps = {
  note: TNoteDetail;
  source?: TSource;
};

export type TNoteDetailPassageProps = {
  note: TNote;
  source?: TSource;
  onSourcePress: (source: TSource) => void;
};

export type TNoteDetailRowBaseProps = {
  left: ReactNode;
  title?: string;
  titleId?: TI18nId;
  titleColor?: TThemeColorKey;
  subtitle?: string;
  showChevron?: boolean;
  onPress: () => void;
  testID: string;
};

export type TNoteDetailRowProps = Omit<TNoteDetailRowBaseProps, 'left'> & {
  icon: FC<TIconProps>;
  iconColor?: TThemeColorKey;
};

export type TNoteDetailGroupRowProps = {
  item: TNoteDetailGroupItem;
  onPress: (noteGroup: TNoteGroupReference) => void;
};

export type TNoteDetailUserNoteProps = {
  value: string;
  onChangeText: (text: string) => void;
  onBlur: () => void;
};

export type TNoteDetailGroupsProps = {
  items: TNoteDetailGroupItem[];
  onGroupPress: (noteGroup: TNoteGroupReference) => void;
  onAddPress: () => void;
};
