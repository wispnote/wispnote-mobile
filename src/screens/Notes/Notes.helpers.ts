import { FLASH_LIST_SECTION_KEY } from 'components/FlashList/FlashList.constants';

import getDaySections from 'helpers/getDaySections';

import { TGetNoteSectionsParams, TNotesListItem } from './Notes.types';

export function getNoteSections({
  notes,
  totalElements,
  isSemantic,
}: TGetNoteSectionsParams): TNotesListItem[] {
  if (notes.length === 0) {
    return [];
  }

  if (isSemantic) {
    return [
      {
        flashListType: FLASH_LIST_SECTION_KEY,
        labelId: 'screens.notes.section.closestInMeaning',
        count: notes.length,
      },
      ...notes,
    ];
  }

  return getDaySections({ items: notes, getIsoDate: ({ note }) => note.createdAt, totalElements });
}
