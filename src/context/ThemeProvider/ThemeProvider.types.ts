import Palette from 'enums/Palette';
import Theme from 'enums/Theme';

export type TThemeState = {
  selectedTheme: Theme;
  selectedPalette: Palette;
  activeTheme: Theme.LIGHT | Theme.DARK;
};

export type TThemeDispatch = {
  setSelectedTheme: (theme: Theme) => void;
  setSelectedPalette: (palette: Palette) => void;
};

export type TThemeContext = {
  themeState: TThemeState;
  themeDispatch: TThemeDispatch;
};

export type TStoredAppearance = {
  theme: Theme;
  palette: Palette;
};
