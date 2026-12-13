import { TI18nId } from 'types/common';
import { TSectionHeaderItem, TSectionItem } from 'types/list';
import { TNoteWithSource } from 'types/note';

export type TNotesSectionProps = {
  count?: number;
};

export type TNotesListItem = TSectionItem<TNoteWithSource, TNotesSectionProps>;

export type TNotesSectionHeaderItem = TSectionHeaderItem<TNotesSectionProps>;

export type TGetNoteSectionsParams = {
  notes: TNoteWithSource[];
  totalElements?: number;
  isSemantic: boolean;
};

export type TUseNotesListParams = {
  search: string;
  isSemantic: boolean;
};

export type TNotesSectionHeaderProps = {
  labelId: TI18nId;
  count?: number;
  isFirst: boolean;
};

export type TNotesListEmptyProps = {
  isLoading: boolean;
  isError: boolean;
  isSearching: boolean;
};

export type TNotesListFooterProps = {
  moreLoading: boolean;
};
