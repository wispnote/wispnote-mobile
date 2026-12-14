import { TNote } from 'api/notes/notes.types';
import { TI18nId } from 'types/common';
import { TNoteWithSource } from 'types/note';

export type TNoteListCardProps = {
  notes: TNoteWithSource[];
  emptyTextId: TI18nId;
  isLoading?: boolean;
  onNotePress?: (note: TNote) => void;
};
