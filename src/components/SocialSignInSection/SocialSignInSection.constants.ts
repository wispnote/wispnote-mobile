import { AppleAuthenticationButtonStyle } from 'expo-apple-authentication';

import Theme from 'enums/Theme';

export const APPLE_BUTTON_HEIGHT = 48;
export const APPLE_BUTTON_CORNER_RADIUS = 24;
export const APPLE_BUTTON_LOADING_OPACITY = 0.5;

export const APPLE_BUTTON_STYLE_MAP: Record<
  Theme.LIGHT | Theme.DARK,
  AppleAuthenticationButtonStyle
> = {
  [Theme.LIGHT]: AppleAuthenticationButtonStyle.BLACK,
  [Theme.DARK]: AppleAuthenticationButtonStyle.WHITE,
};
