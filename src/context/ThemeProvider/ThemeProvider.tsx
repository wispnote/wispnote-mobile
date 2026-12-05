import React, { createContext, ReactElement, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';
import { ThemeProvider as RestyleThemeProvider } from '@shopify/restyle';

import Theme, { getColorsByTheme } from 'enums/Theme';
import { TChildrenOnly } from 'types/common';

import { INITIAL_DISPATCH, INITIAL_STATE } from './ThemeProvider.constants';
import { TThemeContext } from './ThemeProvider.types';

const themeContext = createContext<TThemeContext>({
  themeState: INITIAL_STATE,
  themeDispatch: INITIAL_DISPATCH,
});

function ThemeProvider({ children }: TChildrenOnly): ReactElement {
  const systemColorScheme = useColorScheme();
  const [selectedTheme, setSelectedTheme] = useState<Theme>(INITIAL_STATE.selectedTheme);

  const systemTheme = systemColorScheme === 'dark' ? Theme.DARK : Theme.LIGHT;
  const activeTheme = selectedTheme === Theme.SYSTEM ? systemTheme : selectedTheme;

  const value: TThemeContext = {
    themeState: {
      selectedTheme,
      activeTheme,
    },
    themeDispatch: {
      setSelectedTheme,
    },
  };

  return (
    <themeContext.Provider value={value}>
      <RestyleThemeProvider theme={getColorsByTheme(activeTheme)}>{children}</RestyleThemeProvider>
    </themeContext.Provider>
  );
}

export default ThemeProvider;

export const useThemeContext = (): TThemeContext => useContext(themeContext);
