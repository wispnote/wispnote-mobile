import React from 'react';

import Box from 'components/core/Box';
import GlassView from 'components/core/GlassView';

import {
  ICON_BUTTON_DISABLED_OPACITY,
  ICON_BUTTON_GLASS_EFFECT_STYLE,
  ICON_BUTTON_GLASS_FALLBACK_FILL,
  ICON_BUTTON_GLASS_TINT_COLOR,
  ICON_BUTTON_VARIANT_MAP,
} from '../IconButton.constants';
import { TIconButtonContainerProps } from '../IconButton.types';

function IconButtonContainer({
  variant,
  size,
  pressed,
  disabled,
  glassTintColor,
  children,
}: TIconButtonContainerProps) {
  const opacity = disabled ? ICON_BUTTON_DISABLED_OPACITY : 1;

  if (variant === 'glass') {
    return (
      <GlassView
        width={size.size}
        height={size.size}
        borderRadius={size.size / 2}
        alignItems="center"
        justifyContent="center"
        opacity={opacity}
        effectStyle={ICON_BUTTON_GLASS_EFFECT_STYLE}
        tintColor={glassTintColor ?? ICON_BUTTON_GLASS_TINT_COLOR}
        fallbackTintColor={glassTintColor ?? ICON_BUTTON_GLASS_FALLBACK_FILL}
        pressed={pressed}
        isInteractive>
        {children}
      </GlassView>
    );
  }

  const buttonStyle = ICON_BUTTON_VARIANT_MAP[variant];

  return (
    <Box
      width={size.size}
      height={size.size}
      borderRadius={size.size / 2}
      alignItems="center"
      justifyContent="center"
      backgroundColor={pressed ? buttonStyle.backgroundOnTap : buttonStyle.background}
      opacity={opacity}>
      {children}
    </Box>
  );
}

export default IconButtonContainer;
