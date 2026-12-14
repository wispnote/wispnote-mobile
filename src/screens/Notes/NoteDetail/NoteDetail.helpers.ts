import formatNoteDate from 'helpers/formatNoteDate';

import { TGetNoteSourceSubtitleParams } from './NoteDetail.types';

export function getNoteSourceSubtitle({ note, sourceLabel }: TGetNoteSourceSubtitleParams): string {
  return [sourceLabel, formatNoteDate(note.createdAt)].filter(Boolean).join(' · ');
}
