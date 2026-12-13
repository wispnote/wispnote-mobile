import React, { memo } from 'react';
import { Switch } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { TTheme } from 'theme/theme.types';

import { TSwitchButtonProps } from './SwitchButton.types';

function SwitchButton(props: TSwitchButtonProps) {
  const { colors } = useTheme<TTheme>();

  return (
    <Switch
      accessibilityRole="switch"
      trackColor={{ false: colors.borderOutline, true: colors.accent }}
      thumbColor={colors.textOnColor}
      ios_backgroundColor={colors.borderOutline}
      {...props}
    />
  );
}

export default memo(SwitchButton);
