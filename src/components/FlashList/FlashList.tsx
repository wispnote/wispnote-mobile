import React from 'react';

import { TFlashListProps } from './FlashList.types';
import FlashListBase from './views/FlashListBase';
import FlashListWithScrollListener from './views/FlashListWithScrollListener';

function FlashList<T>({ headerListenerActivated = true, ...rest }: TFlashListProps<T>) {
  const FlashListComponent = headerListenerActivated ? FlashListWithScrollListener : FlashListBase;

  return <FlashListComponent {...rest} />;
}

export default FlashList;
