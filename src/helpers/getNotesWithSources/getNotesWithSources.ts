import { TNote } from 'api/notes/notes.types';
import { TSource } from 'api/sources/sources.types';
import { TNoteWithSource } from 'types/note';

function getNotesWithSources(notes: TNote[], sources: TSource[]): TNoteWithSource[] {
  const sourceById = new Map(sources.map((source) => [source.id, source]));

  return notes.map((note) => ({ note, source: sourceById.get(note.sourceId) }));
}

export default getNotesWithSources;
