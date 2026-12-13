import React from 'react';
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

import useScrollBlurHeader from 'hooks/useScrollBlurHeader';

import { FLASH_LIST_SCROLL_EVENT_THROTTLE } from '../FlashList.constants';
import { TFlashListBaseProps } from '../FlashList.types';
import FlashListBase from './FlashListBase';

function FlashListWithScrollListener<T>({ onScroll, ...rest }: TFlashListBaseProps<T>) {
  const { onScrollHandler } = useScrollBlurHeader();

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    onScrollHandler(event);
    onScroll?.(event);
  }

  return (
    <FlashListBase
      {...rest}
      onScroll={handleScroll}
      scrollEventThrottle={FLASH_LIST_SCROLL_EVENT_THROTTLE}
    />
  );
}

export default FlashListWithScrollListener;
