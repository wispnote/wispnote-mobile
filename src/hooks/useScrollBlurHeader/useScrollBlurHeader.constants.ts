import { NativeStackNavigationOptions } from '@react-navigation/native-stack';

import { IS_ANDROID } from 'constants/platform';

export const TRANSPARENT_HEADER_OPTIONS: Partial<NativeStackNavigationOptions> = IS_ANDROID
  ? { headerBackground: undefined }
  : { headerBlurEffect: undefined };
