import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import Box from 'components/core/Box';

import {
  VOLUME_BAR_ANIMATION,
  VOLUME_BAR_BORDER_RADIUS,
  VOLUME_BAR_MAX_WIDTH,
} from '../Home.constants';
import { getVolumeBarHeight } from '../Home.helpers';
import { THomeVolumeBarProps } from '../Home.types';

function HomeVolumeBar({ value, scaleMax, color }: THomeVolumeBarProps) {
  const height = getVolumeBarHeight(value, scaleMax);

  const animatedStyle = useAnimatedStyle(() => ({
    height: withTiming(height, VOLUME_BAR_ANIMATION),
  }));

  return (
    <Animated.View style={[styles.bar, animatedStyle]}>
      <Box
        flex={1}
        backgroundColor={color}
        borderTopLeftRadius={VOLUME_BAR_BORDER_RADIUS}
        borderTopRightRadius={VOLUME_BAR_BORDER_RADIUS}
      />
    </Animated.View>
  );
}

export default HomeVolumeBar;

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    maxWidth: VOLUME_BAR_MAX_WIDTH,
    overflow: 'hidden',
  },
});
