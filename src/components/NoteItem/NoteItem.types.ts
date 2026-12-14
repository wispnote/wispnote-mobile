import { TNote } from 'api/notes/notes.types';
import { TSource } from 'api/sources/sources.types';

export type TNoteItemContent = {
  note: TNote;
  source?: TSource;
};

export type TNoteItemProps = TNoteItemContent & {
  onPress?: (note: TNote) => void;
};
