import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { TAuthScreensParams } from './Auth/AuthNavigation.types';
import { TChatScreensParams } from './Chat/ChatNavigation.types';
import { THomeScreensParams } from './Home/HomeNavigation.types';

export type TRootStackParams = THomeScreensParams & TChatScreensParams & TAuthScreensParams;

export type TNavigationProps<T extends keyof TRootStackParams> = NativeStackScreenProps<
  TRootStackParams,
  T
>;
