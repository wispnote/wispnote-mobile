import { TDaySectionProps, TSectionItem } from 'types/list';
import { TNoteWithSource } from 'types/note';

export type TNotesListItem = TSectionItem<TNoteWithSource, TDaySectionProps>;

export type TGetNoteSectionsParams = {
  notes: TNoteWithSource[];
  totalElements?: number;
  isSemantic: boolean;
};

export type TUseNotesListParams = {
  search: string;
  isSemantic: boolean;
};

export type TNotesListEmptyProps = {
  isLoading: boolean;
  isError: boolean;
  isSearching: boolean;
};

export type TNotesListFooterProps = {
  moreLoading: boolean;
};
