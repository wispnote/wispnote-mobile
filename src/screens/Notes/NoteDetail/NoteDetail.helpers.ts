import formatNoteDate from 'helpers/formatNoteDate';

import {
  TGetNoteDetailGroupItemsParams,
  TGetNoteSourceSubtitleParams,
  TNoteDetailGroupItem,
} from './NoteDetail.types';

export function getNoteSourceSubtitle({ note, sourceLabel }: TGetNoteSourceSubtitleParams): string {
  return [sourceLabel, formatNoteDate(note.createdAt)].filter(Boolean).join(' · ');
}

export function getNoteDetailGroupItems({
  note,
  noteGroups,
}: TGetNoteDetailGroupItemsParams): TNoteDetailGroupItem[] {
  return note.noteGroups.map((noteGroup) => ({
    noteGroup,
    noteCount: noteGroups.find(({ id }) => id === noteGroup.id)?.noteCount,
  }));
}

export function getSelectableNoteGroups({ note, noteGroups }: TGetNoteDetailGroupItemsParams) {
  return noteGroups.filter(({ id }) => !note.noteGroups.some((noteGroup) => noteGroup.id === id));
}
