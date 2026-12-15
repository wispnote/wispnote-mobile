import { useState } from 'react';
import { GestureResponderEvent, useWindowDimensions } from 'react-native';

import { popconfirmRef } from 'App';
import useAiSettings from 'hooks/useAiSettings';

import { BACK_TAP_AREA_RATIO, LAST_SLIDE_INDEX } from './AiPermission.constants';

export function useAiPermissionSlides() {
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);

  function handleNext() {
    setActiveIndex((index) => Math.min(index + 1, LAST_SLIDE_INDEX));
  }

  function handleBack() {
    setActiveIndex((index) => Math.max(index - 1, 0));
  }

  function handleSlidePress({ nativeEvent }: GestureResponderEvent) {
    if (nativeEvent.pageX < width * BACK_TAP_AREA_RATIO) {
      handleBack();
      return;
    }

    handleNext();
  }

  return {
    activeIndex,
    isLastSlide: activeIndex === LAST_SLIDE_INDEX,
    handleNext,
    handleSlidePress,
  };
}

export function useHandleAiPermissionAnswer() {
  const { isAiProcessingEnabled, isUpdating, handleAiProcessingChange } = useAiSettings();

  function handleAllowPressed() {
    handleAiProcessingChange(true);
  }

  function handleNotNowPressed() {
    popconfirmRef.current?.show({
      type: 'danger',
      titleId: 'screens.aiPermission.decline.title',
      descriptionId: 'screens.aiPermission.decline.description',
      confirmButtonId: 'button.dontAllow',
      cancelButtonId: 'button.goBack',
      onConfirm: () => handleAiProcessingChange(false),
    });
  }

  return {
    isUpdating,
    isAllowing: isUpdating && isAiProcessingEnabled,
    isDeclining: isUpdating && !isAiProcessingEnabled,
    handleAllowPressed,
    handleNotNowPressed,
  };
}
