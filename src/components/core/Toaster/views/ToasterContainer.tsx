import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Box from 'components/core/Box';
import GlassView from 'components/core/GlassView';

import spacing from 'theme/spacing';

import { TOASTER_BORDER_RADIUS, TOASTER_VARIANT_MAP } from '../Toaster.constants';
import { TToasterContainerProps } from '../Toaster.types';

function ToasterContainer({ variant, children }: TToasterContainerProps) {
  const { top: topInset } = useSafeAreaInsets();
  const { containerColor, containerFallbackColor } = TOASTER_VARIANT_MAP[variant];

  return (
    <Box style={{ paddingTop: topInset + spacing.xxs }} px="m">
      <GlassView
        effectStyle="regular"
        tintColor={containerColor}
        fallbackTintColor={containerFallbackColor}
        borderRadius={TOASTER_BORDER_RADIUS}
        p="sm">
        {children}
      </GlassView>
    </Box>
  );
}

export default ToasterContainer;
