import React from 'react';

import Box from 'components/core/Box';
import GlassView from 'components/core/GlassView';

import {
  BUTTON_DISABLED_OPACITY,
  BUTTON_GLASS_EFFECT_STYLE,
  BUTTON_GLASS_FALLBACK_FILL,
  BUTTON_GLASS_TINT_COLOR,
} from '../Button.constants';
import { getButtonStyle } from '../Button.helpers';
import { TButtonContainerProps } from '../Button.types';

function ButtonContainer({
  variant,
  buttonSize,
  pressed,
  disabled,
  loading,
  glassTintColor,
  children,
}: TButtonContainerProps) {
  const opacity = disabled ? BUTTON_DISABLED_OPACITY : 1;

  if (variant === 'glass') {
    return (
      <GlassView
        flexDirection="row"
        alignItems="center"
        justifyContent="center"
        gap="s"
        minHeight={buttonSize.minHeight}
        px={buttonSize.paddingHorizontal}
        borderRadius={buttonSize.borderRadius}
        opacity={opacity}
        effectStyle={BUTTON_GLASS_EFFECT_STYLE}
        tintColor={glassTintColor ?? BUTTON_GLASS_TINT_COLOR}
        fallbackTintColor={glassTintColor ?? BUTTON_GLASS_FALLBACK_FILL}
        pressed={pressed}
        isInteractive>
        {children}
      </GlassView>
    );
  }

  return (
    <Box
      flexDirection="row"
      alignItems="center"
      justifyContent="center"
      gap="s"
      minHeight={buttonSize.minHeight}
      px={buttonSize.paddingHorizontal}
      borderRadius={buttonSize.borderRadius}
      backgroundColor={getButtonStyle({ variant, pressed, disabled, loading }).background}
      opacity={opacity}>
      {children}
    </Box>
  );
}

export default ButtonContainer;
