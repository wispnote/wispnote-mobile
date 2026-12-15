import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import Box from 'components/core/Box';

import { PROGRESS_BAR_HEIGHT, SLIDE_DURATION } from '../AiPermission.constants';
import { TAiPermissionProgressBarProps } from '../AiPermission.types';

function AiPermissionProgressBar({ isFilled, isActive, onFinish }: TAiPermissionProgressBarProps) {
  const isReducedMotion = useReducedMotion();
  const progress = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));

  useEffect(() => {
    if (isFilled || !isActive || isReducedMotion) {
      progress.value = isFilled || isActive ? 1 : 0;
      return;
    }

    progress.value = 0;
    progress.value = withTiming(
      1,
      { duration: SLIDE_DURATION, easing: Easing.linear },
      (finished) => {
        if (finished) {
          scheduleOnRN(onFinish);
        }
      }
    );
  }, [isFilled, isActive, isReducedMotion]);

  return (
    <Box
      flex={1}
      height={PROGRESS_BAR_HEIGHT}
      borderRadius={PROGRESS_BAR_HEIGHT}
      backgroundColor="backgroundSecondaryActive"
      overflow="hidden">
      <Animated.View style={[styles.fill, animatedStyle]}>
        <Box flex={1} backgroundColor="textPrimary" />
      </Animated.View>
    </Box>
  );
}

export default AiPermissionProgressBar;

const styles = StyleSheet.create({
  fill: {
    height: '100%',
  },
});
