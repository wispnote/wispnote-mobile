import React, { memo } from 'react';
import { Pressable } from 'react-native';

import Box from 'components/core/Box';

import {
  ICON_BUTTON_DISABLED_OPACITY,
  ICON_BUTTON_HIT_SLOP,
  ICON_BUTTON_SIZE_MAP,
  ICON_BUTTON_VARIANT_MAP,
} from './IconButton.constants';
import { TIconButtonProps } from './IconButton.types';

function IconButton({
  icon: Icon,
  variant = 'ghost',
  size = 'medium',
  disabled,
  ...rest
}: TIconButtonProps) {
  const buttonSize = ICON_BUTTON_SIZE_MAP[size];
  const buttonStyle = ICON_BUTTON_VARIANT_MAP[variant];

  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={ICON_BUTTON_HIT_SLOP}
      disabled={disabled}
      {...rest}>
      {({ pressed }) => (
        <Box
          width={buttonSize.size}
          height={buttonSize.size}
          borderRadius={buttonSize.size / 2}
          alignItems="center"
          justifyContent="center"
          backgroundColor={pressed ? buttonStyle.backgroundOnTap : buttonStyle.background}
          opacity={disabled ? ICON_BUTTON_DISABLED_OPACITY : 1}>
          <Icon
            width={buttonSize.iconSize}
            height={buttonSize.iconSize}
            iconColor={buttonStyle.icon}
          />
        </Box>
      )}
    </Pressable>
  );
}

export default memo(IconButton);
