import { ComponentRef, useEffect, useRef, useState } from 'react';
import {
  GestureResponderEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import {
  BACK_TAP_AREA_RATIO,
  LAST_SLIDE_INDEX,
  SLIDE_DURATION,
  SLIDE_TRANSITION_DURATION,
} from './AiPermission.constants';

function useAiPermissionSlides() {
  const { width } = useWindowDimensions();
  const isReducedMotion = useReducedMotion();
  const scrollViewRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const isLastSlide = activeIndex === LAST_SLIDE_INDEX;

  function goToSlide(index: number) {
    const nextIndex = Math.max(0, Math.min(index, LAST_SLIDE_INDEX));

    if (nextIndex === activeIndex) {
      return;
    }

    setActiveIndex(nextIndex);
    setIsTransitioning(!isReducedMotion);
    scrollViewRef.current?.scrollTo({ x: nextIndex * width, animated: !isReducedMotion });
  }

  function handleNext() {
    if (!isTransitioning) {
      goToSlide(activeIndex + 1);
    }
  }

  function handleSlidePress({ nativeEvent }: GestureResponderEvent) {
    const isBackTap = nativeEvent.pageX < width * BACK_TAP_AREA_RATIO;

    goToSlide(isBackTap ? activeIndex - 1 : activeIndex + 1);
  }

  function handleScrollEnd({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) {
    setActiveIndex(Math.round(nativeEvent.contentOffset.x / width));
  }

  useEffect(() => {
    if (isLastSlide || isReducedMotion) {
      return undefined;
    }

    const timer = setTimeout(() => goToSlide(activeIndex + 1), SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [activeIndex, isReducedMotion, width]);

  useEffect(() => {
    if (!isTransitioning) {
      return undefined;
    }

    const timer = setTimeout(() => setIsTransitioning(false), SLIDE_TRANSITION_DURATION);

    return () => clearTimeout(timer);
  }, [isTransitioning]);

  return {
    scrollViewRef,
    width,
    activeIndex,
    isLastSlide,
    isTransitioning,
    handleNext,
    handleSlidePress,
    handleScrollEnd,
  };
}

export default useAiPermissionSlides;
