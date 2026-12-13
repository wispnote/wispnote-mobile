import { TSectionHeaderItem, TSectionItem, TSectionList } from 'types/list';

import { FLASH_LIST_SECTION_KEY } from './FlashList.constants';

export function isSection<T, ExtraSectionProps>(
  item?: TSectionItem<T, ExtraSectionProps>
): item is TSectionHeaderItem<ExtraSectionProps> {
  return item?.flashListType === FLASH_LIST_SECTION_KEY;
}

export function isFirstItem<T, ExtraSectionProps>(
  data: TSectionList<T, ExtraSectionProps>,
  itemIndex: number
): boolean {
  const previousItem = data[itemIndex - 1];

  return !previousItem || isSection(previousItem);
}

export function isLastItem<T, ExtraSectionProps>(
  data: TSectionList<T, ExtraSectionProps>,
  itemIndex: number
): boolean {
  const nextItem = data[itemIndex + 1];

  return !nextItem || isSection(nextItem);
}
