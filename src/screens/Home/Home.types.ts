import { TNoteGroup } from 'api/noteGroups/noteGroups.types';
import { TNote } from 'api/notes/notes.types';
import { TSource } from 'api/sources/sources.types';
import { TI18nId } from 'types/common';

export type THomeLatestNote = {
  note: TNote;
  source?: TSource;
};

export type THomeSectionTitleProps = {
  titleId: TI18nId;
  onPress: () => void;
  testID: string;
};

export type THomeGroupsProps = {
  noteGroups: TNoteGroup[];
  onSeeAllPress: () => void;
};

export type THomeGroupCardProps = {
  noteGroup: TNoteGroup;
};

export type THomeGroupCardBackgroundProps = {
  noteGroupId: string;
};

export type THomeLatestNotesProps = {
  latestNotes: THomeLatestNote[];
  onSeeAllPress: () => void;
};

export type THomeLatestNoteItemProps = {
  latestNote: THomeLatestNote;
};
