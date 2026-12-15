import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import Box from 'components/core/Box';

import { PROGRESS_BAR_HEIGHT, SLIDE_DURATION } from '../AiPermission.constants';
import { TAiPermissionProgressBarProps } from '../AiPermission.types';

function AiPermissionProgressBar({ state, isLast }: TAiPermissionProgressBarProps) {
  const isReducedMotion = useReducedMotion();
  const progress = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));

  useEffect(() => {
    if (state !== 'active' || isLast || isReducedMotion) {
      progress.value = state === 'pending' ? 0 : 1;
      return;
    }

    progress.value = 0;
    progress.value = withTiming(1, { duration: SLIDE_DURATION, easing: Easing.linear });
  }, [state, isLast, isReducedMotion]);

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
