import { TNoteItemProps } from './NoteItem.types';

export function getNoteItemTitle({ note, source }: TNoteItemProps): string {
  return note.selectedText || note.userNote || source?.title || source?.url || '';
}

export function getNoteItemDescription({ note, source }: TNoteItemProps): string | undefined {
  const title = getNoteItemTitle({ note, source });

  return [source?.title, source?.url].find((text) => !!text && text !== title);
}
