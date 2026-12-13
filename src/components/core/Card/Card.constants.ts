import { Platform } from 'react-native';

export const CARD_BORDER_RADIUS = Platform.select({ ios: 24, default: 16 });
export const CARD_BORDER_WIDTH = Platform.select({ ios: 0, default: 1 });
