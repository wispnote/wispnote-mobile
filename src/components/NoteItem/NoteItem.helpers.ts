import { TNoteItemContent } from './NoteItem.types';

export function getNoteItemTitle({ note, source }: TNoteItemContent): string {
  return note.selectedText || note.userNote || source?.title || source?.url || '';
}

export function getNoteItemDescription({ note, source }: TNoteItemContent): string | undefined {
  const title = getNoteItemTitle({ note, source });

  return [source?.title, source?.url].find((text) => !!text && text !== title);
}
