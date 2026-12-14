import React from 'react';
import { NativeStackNavigationOptions } from '@react-navigation/native-stack';

import { NavigationHeaderBlurBackground } from 'components/Navigation';

import LIQUID_GLASS from 'constants/liquidGlass';
import { IS_ANDROID } from 'constants/platform';
import { TBlurTargetRef } from 'context/BlurTargetProvider/BlurTargetProvider.types';
import Theme, { getHeaderBlurStyleByTheme } from 'enums/Theme';

export function getBlurredHeaderOptions(
  theme?: Theme,
  blurTarget?: TBlurTargetRef
): Partial<NativeStackNavigationOptions> {
  return IS_ANDROID
    ? { headerBackground: () => <NavigationHeaderBlurBackground blurTarget={blurTarget} /> }
    : {
        headerBlurEffect: LIQUID_GLASS.SUPPORTED ? undefined : getHeaderBlurStyleByTheme(theme),
      };
}
