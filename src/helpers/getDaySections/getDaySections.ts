import { FLASH_LIST_SECTION_KEY } from 'components/FlashList/FlashList.constants';

import groupByDay from 'helpers/groupByDay';
import { TI18nId } from 'types/common';
import { TDaySectionProps, TSectionHeaderItem, TSectionList } from 'types/list';

import { TGetDaySectionsParams } from './getDaySections.types';

function getSection(labelId: TI18nId, count?: number): TSectionHeaderItem<TDaySectionProps> {
  return { flashListType: FLASH_LIST_SECTION_KEY, labelId, count };
}

function getDaySections<T extends object>({
  items,
  getIsoDate,
  totalElements,
}: TGetDaySectionsParams<T>): TSectionList<T, TDaySectionProps> {
  const { today, yesterday, earlier } = groupByDay(items, getIsoDate);
  const earlierCount =
    totalElements === undefined ? undefined : totalElements - today.length - yesterday.length;

  return [
    ...(today.length ? [getSection('label.today', today.length), ...today] : []),
    ...(yesterday.length ? [getSection('label.yesterday', yesterday.length), ...yesterday] : []),
    ...(earlier.length ? [getSection('label.earlier', earlierCount), ...earlier] : []),
  ];
}

export default getDaySections;
