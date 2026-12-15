import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { TAiPermissionScreensParams } from './AiPermission/AiPermissionNavigation.types';
import { TAuthScreensParams } from './Auth/AuthNavigation.types';
import { TChatScreensParams } from './Chat/ChatNavigation.types';
import { TGroupsScreensParams } from './Groups/GroupsNavigation.types';
import { THomeScreensParams } from './Home/HomeNavigation.types';
import { TNotesScreensParams } from './Notes/NotesNavigation.types';
import { TSettingsScreensParams } from './Settings/SettingsNavigation.types';
import { TSourcesScreensParams } from './Sources/SourcesNavigation.types';

export type TRootStackParams = THomeScreensParams &
  TNotesScreensParams &
  TSourcesScreensParams &
  TGroupsScreensParams &
  TChatScreensParams &
  TSettingsScreensParams &
  TAiPermissionScreensParams &
  TAuthScreensParams;

export type TNavigationProps<T extends keyof TRootStackParams> = NativeStackScreenProps<
  TRootStackParams,
  T
>;
