import { Platform } from 'react-native';

export const CARD_BORDER_RADIUS = 24;
export const CARD_BORDER_WIDTH = Platform.select({ ios: 0, default: 1 });
