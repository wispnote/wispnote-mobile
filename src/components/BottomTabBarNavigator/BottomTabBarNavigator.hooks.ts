import { NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { useTheme } from '@shopify/restyle';

import { DEFAULT_STACK_NAVIGATION_OPTIONS, HEADER_TITLE_STYLE } from 'theme/navigation';
import { TTheme } from 'theme/theme.types';

function useTabStackScreenOptions(): NativeStackNavigationOptions {
  const { colors } = useTheme<TTheme>();

  return {
    ...DEFAULT_STACK_NAVIGATION_OPTIONS,
    headerTitleStyle: { ...HEADER_TITLE_STYLE, color: colors.textPrimary },
    headerBlurEffect: undefined,
  };
}

export default useTabStackScreenOptions;
