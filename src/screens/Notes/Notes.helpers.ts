import { FLASH_LIST_SECTION_KEY } from 'components/FlashList/FlashList.constants';

import { TNote } from 'api/notes/notes.types';
import { TI18nId } from 'types/common';
import { TNoteWithSource } from 'types/note';

import { TGetNoteSectionsParams, TNotesListItem, TNotesSectionHeaderItem } from './Notes.types';

function getDayStart(daysAgo: number): number {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);

  return date.getTime();
}

function getCreatedTime(note: TNote): number {
  return new Date(note.createdAt).getTime();
}

function getSection(labelId: TI18nId, count?: number): TNotesSectionHeaderItem {
  return { flashListType: FLASH_LIST_SECTION_KEY, labelId, count };
}

function getDaySections(notes: TNoteWithSource[], totalElements?: number): TNotesListItem[] {
  const todayStart = getDayStart(0);
  const yesterdayStart = getDayStart(1);
  const today = notes.filter(({ note }) => getCreatedTime(note) >= todayStart);
  const yesterday = notes.filter(
    ({ note }) => getCreatedTime(note) >= yesterdayStart && getCreatedTime(note) < todayStart
  );
  const earlier = notes.filter(({ note }) => getCreatedTime(note) < yesterdayStart);
  const earlierCount =
    totalElements === undefined ? undefined : totalElements - today.length - yesterday.length;

  return [
    ...(today.length ? [getSection('label.today', today.length), ...today] : []),
    ...(yesterday.length ? [getSection('label.yesterday', yesterday.length), ...yesterday] : []),
    ...(earlier.length ? [getSection('label.earlier', earlierCount), ...earlier] : []),
  ];
}

export function getNoteSections({
  notes,
  totalElements,
  isSemantic,
}: TGetNoteSectionsParams): TNotesListItem[] {
  if (notes.length === 0) {
    return [];
  }

  if (isSemantic) {
    return [getSection('screens.notes.section.closestInMeaning', notes.length), ...notes];
  }

  return getDaySections(notes, totalElements);
}
