import React from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Box from 'components/core/Box';

import spacing from 'theme/spacing';

import { AI_PERMISSION_SLIDES } from './AiPermission.constants';
import useAiPermissionSlides from './AiPermission.hooks';
import AiPermissionActions from './views/AiPermissionActions';
import AiPermissionProgress from './views/AiPermissionProgress';
import AiPermissionSlide from './views/AiPermissionSlide';

function AiPermission() {
  const { top: topInset, bottom: bottomInset } = useSafeAreaInsets();
  const {
    scrollViewRef,
    width,
    activeIndex,
    isLastSlide,
    isTransitioning,
    handleNext,
    handleSlidePress,
    handleScrollEnd,
  } = useAiPermissionSlides();

  return (
    <Box
      flex={1}
      style={{ paddingTop: topInset + spacing.s, paddingBottom: bottomInset + spacing.m }}>
      <AiPermissionProgress activeIndex={activeIndex} />
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        bounces={false}
        pointerEvents={isTransitioning ? 'none' : 'auto'}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}>
        {AI_PERMISSION_SLIDES.map((slide, index) => (
          <AiPermissionSlide
            key={slide.visual}
            slide={slide}
            isActive={index === activeIndex}
            width={width}
            onPress={handleSlidePress}
          />
        ))}
      </ScrollView>
      <AiPermissionActions isLastSlide={isLastSlide} onNext={handleNext} />
    </Box>
  );
}

export default AiPermission;
