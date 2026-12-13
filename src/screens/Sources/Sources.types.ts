import { TSource } from 'api/sources/sources.types';
import { TDaySectionProps, TSectionItem } from 'types/list';

export type TSourcesListItem = TSectionItem<TSource, TDaySectionProps>;

export type TSourcesItemProps = {
  source: TSource;
  onPress: (source: TSource) => void;
};
