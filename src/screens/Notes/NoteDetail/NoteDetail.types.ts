import { FC } from 'react';

import { TNote } from 'api/notes/notes.types';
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

export type TGetNoteSourceSubtitleParams = {
  note: TNote;
  sourceLabel: string;
};

export type TNoteDetailContentProps = {
  note: TNote;
  source?: TSource;
};

export type TNoteDetailPassageProps = {
  note: TNote;
  source?: TSource;
  onSourcePress: (source: TSource) => void;
};

export type TNoteDetailRowProps = {
  icon: FC<TIconProps>;
  iconColor?: TThemeColorKey;
  title?: string;
  titleId?: TI18nId;
  titleColor?: TThemeColorKey;
  subtitle?: string;
  showChevron?: boolean;
  onPress: () => void;
  testID: string;
};

export type TNoteDetailUserNoteProps = {
  value: string;
  onChangeText: (text: string) => void;
  onBlur: () => void;
};

export type TNoteDetailGroupsProps = {
  onAddPress: () => void;
};
