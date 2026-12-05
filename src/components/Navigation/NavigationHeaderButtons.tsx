import React from 'react';

import Box from 'components/core/Box';
import IconButton from 'components/core/IconButton';

import { THeaderButtonsProps } from 'hooks/useHeaderButtons/useHeaderButtons.types';

function NavigationHeaderButtons({ specs }: THeaderButtonsProps) {
  return (
    <Box flexDirection="row" alignItems="center" gap="xs">
      {specs.map((spec, index) =>
        spec.type === 'custom' ? (
          <Box key={index}>{spec.element}</Box>
        ) : (
          <IconButton
            key={spec.accessibilityLabel}
            icon={spec.icon}
            size="small"
            onPress={spec.onPress}
            accessibilityLabel={spec.accessibilityLabel}
            testID={spec.accessibilityLabel}
          />
        )
      )}
    </Box>
  );
}

export default NavigationHeaderButtons;
