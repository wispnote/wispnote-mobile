import React from 'react';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { AlertCircleIcon } from 'components/Icons';

import LIQUID_GLASS from 'constants/liquidGlass';

import { TOASTER_VARIANT_MAP } from '../Toaster.constants';
import { TToasterContentProps } from '../Toaster.types';

function ToasterContent({
  variant,
  titleId,
  titleProps,
  descriptionId,
  descriptionProps,
  icon: Icon = AlertCircleIcon,
}: TToasterContentProps) {
  const { iconBackgroundColor, iconBorderColor, fallbackContentColor } =
    TOASTER_VARIANT_MAP[variant];
  const textColor = LIQUID_GLASS.SUPPORTED ? 'textPrimary' : fallbackContentColor;

  return (
    <Box flexDirection="row" alignItems="center" gap="sm">
      <Avatar
        size="small"
        icon={Icon}
        iconColor={LIQUID_GLASS.SUPPORTED ? 'textPrimary' : iconBorderColor}
        backgroundColor={iconBackgroundColor}
        borderColor={iconBorderColor}
      />
      <Box flex={1} gap="xs">
        <Text textId={titleId} {...titleProps} color={textColor} variant="textBodySubBold" />
        {descriptionId && (
          <Text
            textId={descriptionId}
            {...descriptionProps}
            variant="textBodySmall"
            color={textColor}
          />
        )}
      </Box>
    </Box>
  );
}

export default ToasterContent;
