import React from 'react';

import { TScrollViewProps } from './ScrollView.types';
import ScrollViewBase from './views/ScrollViewBase';
import ScrollViewWithScrollListener from './views/ScrollViewWithScrollListener';

function ScrollView({ headerListenerActivated = true, ...rest }: TScrollViewProps) {
  const ScrollViewComponent = headerListenerActivated
    ? ScrollViewWithScrollListener
    : ScrollViewBase;

  return <ScrollViewComponent {...rest} />;
}

export default ScrollView;
