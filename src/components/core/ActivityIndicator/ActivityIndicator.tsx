import React from 'react';
import { ActivityIndicator as NativeActivityIndicator } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { TTheme } from 'theme/theme.types';

import { TActivityIndicatorProps } from './ActivityIndicator.types';

function ActivityIndicator({ color = 'textSecondary', ...rest }: TActivityIndicatorProps) {
  const { colors } = useTheme<TTheme>();

  return <NativeActivityIndicator color={colors[color]} {...rest} />;
}

export default ActivityIndicator;
