import { useSources } from 'api/sources';
import getDaySections from 'helpers/getDaySections';

import { SOURCES_PAGE_SIZE } from './Sources.constants';

function useSourcesList() {
  const {
    data: sources,
    totalElements,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useSources({ options: { size: SOURCES_PAGE_SIZE } });

  function handleEndReached() {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }

  return {
    listItems: getDaySections({
      items: sources,
      getIsoDate: (source) => source.lastActivityAt,
      totalElements,
    }),
    isLoading,
    isError,
    refetch,
    moreLoading: isFetchingNextPage,
    handleEndReached,
  };
}

export default useSourcesList;
