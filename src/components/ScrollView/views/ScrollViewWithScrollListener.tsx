import React from 'react';
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

import useScrollBlurHeader from 'hooks/useScrollBlurHeader';

import { SCROLL_EVENT_THROTTLE } from '../ScrollView.constants';
import { TScrollViewWithScrollListenerProps } from '../ScrollView.types';
import ScrollViewBase from './ScrollViewBase';

function ScrollViewWithScrollListener({
  onScrollHandlerCallback,
  ...rest
}: TScrollViewWithScrollListenerProps) {
  const { onScrollHandler } = useScrollBlurHeader();

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    onScrollHandler(event);
    onScrollHandlerCallback?.(event);
  }

  return (
    <ScrollViewBase {...rest} onScroll={handleScroll} scrollEventThrottle={SCROLL_EVENT_THROTTLE} />
  );
}

export default ScrollViewWithScrollListener;
