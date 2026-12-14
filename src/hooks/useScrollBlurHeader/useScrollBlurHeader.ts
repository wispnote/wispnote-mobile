import { useEffect, useMemo, useRef } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { useHeaderHeight } from '@react-navigation/elements';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useTheme } from '@shopify/restyle';

import { IS_IOS } from 'constants/platform';
import { useBlurTargetContext } from 'context/BlurTargetProvider';
import { useThemeContext } from 'context/ThemeProvider';
import spacing from 'theme/spacing';
import { TTheme } from 'theme/theme.types';

import { TRANSPARENT_HEADER_OPTIONS } from './useScrollBlurHeader.constants';
import { getBlurredHeaderOptions } from './useScrollBlurHeader.helpers';

function useScrollBlurHeader() {
  const isFocused = useIsFocused();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation();
  const { colors } = useTheme<TTheme>();
  const { themeState } = useThemeContext();
  const { blurTargetState } = useBlurTargetContext();
  const isHeaderBlurredRef = useRef(false);

  const headerBlurOffset = (IS_IOS ? -headerHeight : 0) + spacing.m;

  const blurredHeaderOptions = useMemo(
    () => getBlurredHeaderOptions(themeState.activeTheme, blurTargetState.blurTargetRef),
    [themeState.activeTheme, blurTargetState.blurTargetRef]
  );

  useEffect(() => {
    isHeaderBlurredRef.current = false;
    navigation.setOptions({
      headerStyle: { backgroundColor: colors.transparent },
      ...TRANSPARENT_HEADER_OPTIONS,
    });
  }, [themeState.activeTheme]);

  function onScrollHandler(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const shouldBlur = event.nativeEvent.contentOffset.y > headerBlurOffset;

    if (!isFocused || shouldBlur === isHeaderBlurredRef.current) {
      return;
    }

    isHeaderBlurredRef.current = shouldBlur;
    navigation.setOptions({
      headerStyle: { backgroundColor: colors.transparent },
      headerShadowVisible: false,
      ...(shouldBlur ? blurredHeaderOptions : TRANSPARENT_HEADER_OPTIONS),
    });
  }

  return { onScrollHandler };
}

export default useScrollBlurHeader;
