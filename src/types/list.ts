import { FLASH_LIST_SECTION_KEY } from 'components/FlashList/FlashList.constants';

import { TI18nId } from 'types/common';

export type TSectionHeaderItem<ExtraSectionProps = unknown> = {
  flashListType: typeof FLASH_LIST_SECTION_KEY;
  labelId: TI18nId;
} & ExtraSectionProps;

export type TSectionItem<T, ExtraSectionProps = unknown> =
  (T & { flashListType?: never }) | TSectionHeaderItem<ExtraSectionProps>;

export type TDaySectionProps = {
  count?: number;
};

export type TSectionList<T, ExtraSectionProps = unknown> = TSectionItem<T, ExtraSectionProps>[];
