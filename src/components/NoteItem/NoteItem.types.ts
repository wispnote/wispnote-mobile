import { TNote } from 'api/notes/notes.types';
import { TSource } from 'api/sources/sources.types';
import { TNoteDateStyle } from 'helpers/formatNoteDate/formatNoteDate.types';

export type TNoteItemContent = {
  note: TNote;
  source?: TSource;
};

export type TNoteItemProps = TNoteItemContent & {
  dateStyle?: TNoteDateStyle;
  onPress?: (note: TNote) => void;
};
