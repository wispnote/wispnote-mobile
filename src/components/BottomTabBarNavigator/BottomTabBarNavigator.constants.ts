import { ImageSourcePropType } from 'react-native';

import IMAGES from 'constants/images';

import { TBottomTabParams } from './BottomTabBarNavigator.types';

export const TAB_BAR_ICONS: Record<keyof TBottomTabParams, ImageSourcePropType> = {
  HomeStack: IMAGES.tabBarHome,
  NotesStack: IMAGES.tabBarNotes,
  SourcesStack: IMAGES.tabBarSources,
  GroupsStack: IMAGES.tabBarGroups,
};

export const TAB_LABEL_FONT_SIZE = 10;

export const TAB_ACTIVE_INDICATOR_ALPHA = 0.1;
