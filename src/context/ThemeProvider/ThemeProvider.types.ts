import Theme from 'enums/Theme';

export type TThemeState = {
  selectedTheme: Theme;
  activeTheme: Theme.LIGHT | Theme.DARK;
};

export type TThemeDispatch = {
  setSelectedTheme: (theme: Theme) => void;
};

export type TThemeContext = {
  themeState: TThemeState;
  themeDispatch: TThemeDispatch;
};
