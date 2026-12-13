import { StyleSheet } from 'react-native';

import { TAvatarSize, TAvatarSizeProperty } from './Avatar.types';

export const AVATAR_BORDER_WIDTH = StyleSheet.hairlineWidth * 3;

export const AVATAR_SIZE_MAP: Record<TAvatarSize, TAvatarSizeProperty> = {
  small: { size: 40, iconSize: 20, borderRadius: 20 },
  smallMedium: { size: 44, iconSize: 20, borderRadius: 22 },
  medium: { size: 48, iconSize: 24, borderRadius: 24 },
  large: { size: 72, iconSize: 32, borderRadius: 36 },
};
