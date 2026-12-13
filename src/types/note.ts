import { TNote } from 'api/notes/notes.types';
import { TSource } from 'api/sources/sources.types';

export type TNoteWithSource = {
  note: TNote;
  source?: TSource;
};
