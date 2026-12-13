import React, { memo } from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { AVATAR_BORDER_WIDTH } from './Avatar.constants';
import { getAvatarSize } from './Avatar.helpers';
import { TAvatarProps } from './Avatar.types';

function Avatar({
  label,
  labelColor = 'textInverted',
  icon: Icon,
  iconColor,
  size = 'medium',
  backgroundColor = 'backgroundPrimary',
  borderColor = 'borderOutline',
}: TAvatarProps) {
  const avatarSize = getAvatarSize(size);

  return (
    <Box
      width={avatarSize.size}
      height={avatarSize.size}
      borderWidth={AVATAR_BORDER_WIDTH}
      borderRadius={avatarSize.borderRadius}
      borderColor={borderColor}
      backgroundColor={backgroundColor}
      alignItems="center"
      justifyContent="center">
      {Icon ? (
        <Icon width={avatarSize.iconSize} height={avatarSize.iconSize} iconColor={iconColor} />
      ) : (
        <Text variant="textBodySubBold" color={labelColor} numberOfLines={1}>
          {label}
        </Text>
      )}
    </Box>
  );
}

export default memo(Avatar);
