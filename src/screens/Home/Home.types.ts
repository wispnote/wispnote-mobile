import { TNoteGroup } from 'api/noteGroups/noteGroups.types';
import { TNote } from 'api/notes/notes.types';
import { TI18nId } from 'types/common';
import { TNoteWithSource } from 'types/note';

export type THomeSectionTitleProps = {
  titleId: TI18nId;
  onPress: () => void;
  testID: string;
};

export type THomeGroupsProps = {
  noteGroups: TNoteGroup[];
  onSeeAllPress: () => void;
  onNoteGroupPress: (noteGroup: TNoteGroup) => void;
};

export type THomeLatestNotesProps = {
  latestNotes: TNoteWithSource[];
  onSeeAllPress: () => void;
  onNotePress: (note: TNote) => void;
};
