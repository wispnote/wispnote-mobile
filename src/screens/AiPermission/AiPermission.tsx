import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Box from 'components/core/Box';

import spacing from 'theme/spacing';

import { AI_PERMISSION_SLIDES } from './AiPermission.constants';
import { useAiPermissionSlides, useHandleAiPermissionAnswer } from './AiPermission.hooks';
import AiPermissionActions from './views/AiPermissionActions';
import AiPermissionProgress from './views/AiPermissionProgress';
import AiPermissionSlide from './views/AiPermissionSlide';

function AiPermission() {
  const { top: topInset, bottom: bottomInset } = useSafeAreaInsets();
  const { activeIndex, isLastSlide, handleNext, handleSlidePress } = useAiPermissionSlides();
  const { isUpdating, isAllowing, isDeclining, handleAllowPressed, handleNotNowPressed } =
    useHandleAiPermissionAnswer();
  const slide = AI_PERMISSION_SLIDES[activeIndex];

  return (
    <Box
      flex={1}
      style={{ paddingTop: topInset + spacing.s, paddingBottom: bottomInset + spacing.m }}>
      <AiPermissionProgress activeIndex={activeIndex} onFinish={handleNext} />
      <AiPermissionSlide key={slide.visual} slide={slide} onPress={handleSlidePress} />
      <AiPermissionActions
        isLastSlide={isLastSlide}
        isUpdating={isUpdating}
        isAllowing={isAllowing}
        isDeclining={isDeclining}
        onNext={handleNext}
        onAllow={handleAllowPressed}
        onNotNow={handleNotNowPressed}
      />
    </Box>
  );
}

export default AiPermission;
