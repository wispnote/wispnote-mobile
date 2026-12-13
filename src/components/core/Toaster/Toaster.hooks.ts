import { useEffect, useState } from 'react';
import { LayoutChangeEvent } from 'react-native';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import {
  CLOSE_TIMING_CONFIG,
  OPEN_TIMING_CONFIG,
  TOASTER_TIME_DURATION,
} from './Toaster.constants';
import { TUseSlidingAnimationParams, TUseToasterTimerParams } from './Toaster.types';

export function useSlidingAnimation({ toasterHeight }: TUseSlidingAnimationParams) {
  const translateY = useSharedValue(0);
  const height = useSharedValue(0);

  useEffect(() => {
    height.set(toasterHeight);
    translateY.set(-toasterHeight);
  }, [toasterHeight]);

  const animationStyle = useAnimatedStyle(
    () => ({
      transform: [{ translateY: translateY.get() }],
    }),
    [toasterHeight]
  );

  function slideIn() {
    translateY.set(-height.get());
    translateY.set(withTiming(0, OPEN_TIMING_CONFIG));
  }

  function slideOut(onFinished: () => void) {
    translateY.set(
      withTiming(-height.get(), CLOSE_TIMING_CONFIG, (finished) => {
        if (finished) {
          scheduleOnRN(onFinished);
        }
      })
    );
  }

  return {
    translateY,
    animationStyle,
    slideIn,
    slideOut,
  };
}

export function useViewLayout() {
  const [toasterHeight, setToasterHeight] = useState(0);

  function handleViewLayout({ nativeEvent: { layout } }: LayoutChangeEvent) {
    if (toasterHeight !== layout.height) {
      setToasterHeight(layout.height);
    }
  }

  return {
    handleViewLayout,
    toasterHeight,
  };
}

export function useToasterTimer({ toaster, isPaused, onFinish }: TUseToasterTimerParams) {
  useEffect(() => {
    if (!toaster || isPaused) {
      return undefined;
    }

    const timeout = setTimeout(onFinish, toaster.duration ?? TOASTER_TIME_DURATION);

    return () => clearTimeout(timeout);
  }, [toaster, isPaused]);
}
