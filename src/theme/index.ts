import { createTheme } from '@shopify/restyle';

import breakpoints from './breakpoints';
import darkThemePrimitives from './darkThemePrimitives';
import lightThemePrimitives from './lightThemePrimitives';
import spacing from './spacing';
import { TThemePrimitives } from './theme.types';
import { textVariants } from './variants';

function generateTheme(themePrimitives: TThemePrimitives) {
  return createTheme({
    colors: themePrimitives,
    spacing,
    breakpoints,
    textVariants,
  });
}

export const lightTheme = generateTheme(lightThemePrimitives);

export const darkTheme = generateTheme(darkThemePrimitives);
