import { createTheme } from '@shopify/restyle';

import Palette from 'enums/Palette';

import breakpoints from './breakpoints';
import graphite from './palettes/graphite';
import ink from './palettes/ink';
import linen from './palettes/linen';
import spacing from './spacing';
import { TPalette, TThemePrimitives, TThemeScheme } from './theme.types';
import { textVariants } from './variants';

function generateTheme(themePrimitives: TThemePrimitives) {
  return createTheme({
    colors: themePrimitives,
    spacing,
    breakpoints,
    textVariants,
  });
}

export const PALETTES: Record<Palette, TPalette> = {
  [Palette.GRAPHITE]: graphite,
  [Palette.LINEN]: linen,
  [Palette.INK]: ink,
};

export const lightTheme = generateTheme(linen.light);

const THEMES: Record<Palette, Record<TThemeScheme, typeof lightTheme>> = {
  [Palette.GRAPHITE]: { light: generateTheme(graphite.light), dark: generateTheme(graphite.dark) },
  [Palette.LINEN]: { light: lightTheme, dark: generateTheme(linen.dark) },
  [Palette.INK]: { light: generateTheme(ink.light), dark: generateTheme(ink.dark) },
};

export function getTheme(palette: Palette, scheme: TThemeScheme) {
  return THEMES[palette][scheme];
}
