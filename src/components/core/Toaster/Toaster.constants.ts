import { Easing, WithTimingConfig } from 'react-native-reanimated';

import { TToasterVariantMap } from './Toaster.types';

export const TOASTER_TIME_DURATION = 3000;

export const TOASTER_BORDER_RADIUS = 32;

export const TOASTER_VARIANT_MAP: TToasterVariantMap = {
  error: {
    containerColor: 'statusErrorGhost',
    containerFallbackColor: 'statusErrorPrimary',
    fallbackContentColor: 'textOnColor',
    iconBackgroundColor: 'statusErrorGhost',
    iconBorderColor: 'statusErrorPrimary',
  },
  success: {
    containerColor: 'statusPositiveGhost',
    containerFallbackColor: 'statusPositivePrimary',
    fallbackContentColor: 'textOnColor',
    iconBackgroundColor: 'statusPositiveGhost',
    iconBorderColor: 'statusPositivePrimary',
  },
  warning: {
    containerColor: 'statusWarningGhost',
    containerFallbackColor: 'statusWarningPrimary',
    fallbackContentColor: 'textOnColor',
    iconBackgroundColor: 'statusWarningGhost',
    iconBorderColor: 'statusWarningPrimary',
  },
  natural: {
    containerColor: 'buttonGlassForeground',
    containerFallbackColor: 'brandBackground',
    fallbackContentColor: 'brandForeground',
    iconBackgroundColor: 'backgroundSecondary',
    iconBorderColor: 'borderOutline',
  },
};

export const OPEN_TIMING_CONFIG: WithTimingConfig = {
  duration: 300,
  easing: Easing.out(Easing.ease),
};

export const CLOSE_TIMING_CONFIG: WithTimingConfig = {
  duration: 400,
  easing: Easing.out(Easing.ease),
};
