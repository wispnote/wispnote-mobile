import { TNoteWithSource } from 'types/note';

export type TUseGroupDetailParams = {
  noteGroupId: string;
};

export type TGroupDetailNotesProps = {
  notes: TNoteWithSource[];
};
