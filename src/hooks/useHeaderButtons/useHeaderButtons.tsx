import React, { useCallback } from 'react';
import { NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { useTheme } from '@shopify/restyle';

import LIQUID_GLASS from 'constants/liquidGlass';
import { TTheme } from 'theme/theme.types';

import {
  HEADER_LEFT_ITEMS_IDENTIFIER,
  HEADER_RIGHT_ITEMS_IDENTIFIER,
} from './useHeaderButtons.constants';
import { buildNativeItems } from './useHeaderButtons.helpers';
import { THeaderItemSpec } from './useHeaderButtons.types';
import HeaderFallbackButtons from './views/HeaderFallbackButtons';

// Screens describe their header buttons as specs and pass the result to `navigation.setOptions`.
// `[]` clears a side. Nothing else sets `headerLeft` / `headerRight`.
function useHeaderButtons() {
  const { colors } = useTheme<TTheme>();

  const renderLeftButtons = useCallback(
    (specs: THeaderItemSpec[]): Partial<NativeStackNavigationOptions> =>
      LIQUID_GLASS.SUPPORTED
        ? {
            unstable_headerLeftItems: () =>
              buildNativeItems(specs, colors, HEADER_LEFT_ITEMS_IDENTIFIER),
          }
        : { headerLeft: () => <HeaderFallbackButtons specs={specs} /> },
    [colors]
  );

  const renderRightButtons = useCallback(
    (specs: THeaderItemSpec[]): Partial<NativeStackNavigationOptions> =>
      LIQUID_GLASS.SUPPORTED
        ? {
            unstable_headerRightItems: () =>
              buildNativeItems(specs, colors, HEADER_RIGHT_ITEMS_IDENTIFIER),
          }
        : { headerRight: () => <HeaderFallbackButtons specs={specs} /> },
    [colors]
  );

  return {
    renderLeftButtons,
    renderRightButtons,
  };
}

export default useHeaderButtons;
