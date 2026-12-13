import React from 'react';
import { ListRenderItemInfo } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';

import FlashList, { ListItemCard, MoreLoading } from 'components/FlashList';
import { isFirstItem, isLastItem, isSection } from 'components/FlashList/FlashList.helpers';
import ListErrorContent from 'components/ListErrorContent';
import ListLoadingContent from 'components/ListLoadingContent';
import ListSectionHeader from 'components/ListSectionHeader';

import { TSource } from 'api/sources/sources.types';
import useTabHeaderOptions from 'hooks/useTabHeaderOptions';
import { TNavigationProps } from 'screens/AppNavigation.types';

import { END_REACHED_THRESHOLD } from './Sources.constants';
import useSourcesList from './Sources.hooks';
import { TSourcesListItem } from './Sources.types';
import SourcesEmpty from './views/SourcesEmpty';
import SourcesItem from './views/SourcesItem';

function Sources({ navigation }: TNavigationProps<'Sources'>) {
  const { t } = useTranslation();
  const { listItems, isLoading, isError, refetch, moreLoading, handleEndReached } =
    useSourcesList();

  useTabHeaderOptions();

  function handleSourcePress(source: TSource) {
    navigation.navigate('SourceDetail', { sourceId: source.id });
  }

  function getItemKey(item: TSourcesListItem) {
    return isSection(item) ? item.labelId : item.id;
  }

  function renderItem({ item, index }: ListRenderItemInfo<TSourcesListItem>) {
    if (isSection(item)) {
      return (
        <ListSectionHeader
          labelId={item.labelId}
          countLabel={
            item.count === undefined ? undefined : t('label.sourceCount', { count: item.count })
          }
          isFirst={index === 0}
        />
      );
    }

    return (
      <ListItemCard
        isFirstItem={isFirstItem(listItems, index)}
        isLastItem={isLastItem(listItems, index)}>
        <SourcesItem source={item} onPress={handleSourcePress} />
      </ListItemCard>
    );
  }

  if (isLoading) {
    return <ListLoadingContent />;
  }

  if (isError) {
    return (
      <ListErrorContent buttonProps={{ labelId: 'button.tryAgain', onPress: () => refetch() }} />
    );
  }

  if (listItems.length === 0) {
    return <SourcesEmpty />;
  }

  return (
    <FlashList
      data={listItems}
      keyExtractor={getItemKey}
      renderItem={renderItem}
      ItemSeparatorComponent={null}
      ListFooterComponent={<MoreLoading moreLoading={moreLoading} />}
      onEndReached={handleEndReached}
      onEndReachedThreshold={END_REACHED_THRESHOLD}
      testID="sourcesList"
    />
  );
}

export default Sources;
