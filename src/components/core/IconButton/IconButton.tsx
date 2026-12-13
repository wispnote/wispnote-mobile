import React, { memo } from 'react';
import { Pressable } from 'react-native';

import { ICON_BUTTON_HIT_SLOP } from './IconButton.constants';
import { getIconButtonContentColor, getIconButtonSize } from './IconButton.helpers';
import { TIconButtonProps } from './IconButton.types';
import IconButtonContainer from './views/IconButtonContainer';

function IconButton({
  icon: Icon,
  variant = 'ghost',
  size = 'medium',
  disabled,
  glassTintColor,
  ...rest
}: TIconButtonProps) {
  const buttonSize = getIconButtonSize(size);

  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={ICON_BUTTON_HIT_SLOP}
      disabled={disabled}
      {...rest}>
      {({ pressed }) => (
        <IconButtonContainer
          variant={variant}
          size={buttonSize}
          pressed={pressed}
          disabled={disabled}
          glassTintColor={glassTintColor}>
          <Icon
            width={buttonSize.iconSize}
            height={buttonSize.iconSize}
            iconColor={getIconButtonContentColor({ variant, glassTintColor })}
          />
        </IconButtonContainer>
      )}
    </Pressable>
  );
}

export default memo(IconButton);
