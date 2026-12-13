import { TNote } from 'api/notes/notes.types';
import { TSource } from 'api/sources/sources.types';

import { THomeLatestNote } from './Home.types';

export function getLatestNotes(notes: TNote[], sources: TSource[]): THomeLatestNote[] {
  const sourceById = new Map(sources.map((source) => [source.id, source]));

  return notes.map((note) => ({ note, source: sourceById.get(note.sourceId) }));
}

export function getLatestNoteTitle({ note, source }: THomeLatestNote): string {
  return note.selectedText || note.userNote || source?.title || source?.url || '';
}

export function getLatestNoteDescription(latestNote: THomeLatestNote): string | undefined {
  const title = getLatestNoteTitle(latestNote);
  const { source } = latestNote;

  return [source?.title, source?.url].find((text) => !!text && text !== title);
}
