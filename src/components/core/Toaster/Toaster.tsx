import React, { Fragment, memo, useEffect, useImperativeHandle, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { FullWindowOverlay } from 'react-native-screens';
import { scheduleOnRN } from 'react-native-worklets';

import Box from 'components/core/Box';

import { IS_ANDROID, IS_IOS } from 'constants/platform';

import { useSlidingAnimation, useToasterTimer, useViewLayout } from './Toaster.hooks';
import { TToasterProps, TToasterState } from './Toaster.types';
import ToasterContainer from './views/ToasterContainer';
import ToasterContent from './views/ToasterContent';

const AnimatedBox = Animated.createAnimatedComponent(Box);

const OverlayComponent = IS_IOS ? FullWindowOverlay : Fragment;

function Toaster({ ref }: TToasterProps) {
  const { toasterHeight, handleViewLayout } = useViewLayout();
  const { translateY, animationStyle, slideIn, slideOut } = useSlidingAnimation({
    toasterHeight,
  });
  const [state, setState] = useState<TToasterState>();
  const [isTimerPaused, setIsTimerPaused] = useState(false);

  const panGesture = Gesture.Pan()
    .onStart(() => {
      scheduleOnRN(handlePauseTimer);
    })
    .onChange((event) => {
      if (event.translationY < 0) {
        translateY.set(event.translationY);
      }
    })
    .onFinalize(() => {
      scheduleOnRN(handleResumeTimer);
    })
    .onEnd((event) => {
      if (event.translationY < 0) {
        scheduleOnRN(handleHide);
      }
    });

  useImperativeHandle(
    ref,
    () => ({
      show: setState,
    }),
    []
  );

  useEffect(() => {
    if (state && toasterHeight) {
      slideIn();
    }
  }, [toasterHeight, state]);

  useToasterTimer({
    toaster: state,
    isPaused: isTimerPaused,
    onFinish: handleHide,
  });

  function handlePauseTimer() {
    setIsTimerPaused(true);
  }

  function handleResumeTimer() {
    setIsTimerPaused(false);
  }

  function handleHideAnimationFinished() {
    setState(undefined);
  }

  function handleHide() {
    slideOut(handleHideAnimationFinished);
  }

  if (!state) {
    return null;
  }

  return (
    <OverlayComponent>
      <GestureHandlerRootView style={IS_ANDROID && styles.gestureContainer}>
        <GestureDetector gesture={panGesture}>
          <AnimatedBox
            style={animationStyle}
            position="absolute"
            top={0}
            left={0}
            right={0}
            zIndex={9}
            onLayout={handleViewLayout}
            testID="toaster">
            <ToasterContainer variant={state.variant}>
              <ToasterContent
                variant={state.variant}
                titleId={state.titleId}
                titleProps={state.titleProps}
                descriptionId={state.descriptionId}
                descriptionProps={state.descriptionProps}
                icon={state.icon}
              />
            </ToasterContainer>
          </AnimatedBox>
        </GestureDetector>
      </GestureHandlerRootView>
    </OverlayComponent>
  );
}

export default memo(Toaster);

const styles = StyleSheet.create({
  gestureContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
  },
});
