import { NOOP } from 'constants/noop';
import Theme from 'enums/Theme';

import { TThemeDispatch, TThemeState } from './ThemeProvider.types';

export const INITIAL_STATE: TThemeState = {
  selectedTheme: Theme.SYSTEM,
  activeTheme: Theme.LIGHT,
};

export const INITIAL_DISPATCH: TThemeDispatch = {
  setSelectedTheme: NOOP,
};
