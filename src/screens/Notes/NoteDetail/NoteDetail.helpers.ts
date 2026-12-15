import formatNoteDate from 'helpers/formatNoteDate';

import {
  TGetNoteDetailGroupItemsParams,
  TGetNoteGroupSubtitleParams,
  TGetSelectableNoteGroupsParams,
  TGetNoteSourceSubtitleParams,
  TNoteDetailGroupItem,
} from './NoteDetail.types';

export function getNoteSourceSubtitle({
  note,
  sourceLabel,
  t,
}: TGetNoteSourceSubtitleParams): string {
  const date = formatNoteDate({ isoDate: note.createdAt, t, style: 'relativeWithTime' });

  return [sourceLabel, date].filter(Boolean).join(' · ');
}

export function getNoteDetailGroupItems({
  note,
  noteGroups,
  openAutomationGroupIds,
}: TGetNoteDetailGroupItemsParams): TNoteDetailGroupItem[] {
  return note.noteGroups.map((noteGroup) => ({
    noteGroup,
    noteCount: noteGroups.find(({ id }) => id === noteGroup.id)?.noteCount,
    hasOpenAutomation: openAutomationGroupIds.includes(noteGroup.id),
  }));
}

export function getSelectableNoteGroups({ note, noteGroups }: TGetSelectableNoteGroupsParams) {
  return noteGroups.filter(({ id }) => !note.noteGroups.some((noteGroup) => noteGroup.id === id));
}

export function getNoteGroupSubtitle({
  groupLabel,
  automationLabel,
}: TGetNoteGroupSubtitleParams): string {
  return [groupLabel, automationLabel].filter(Boolean).join(' · ');
}
