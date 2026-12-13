import React, { createContext, ReactElement, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { ThemeProvider as RestyleThemeProvider } from '@shopify/restyle';

import { NOOP } from 'constants/noop';
import Palette from 'enums/Palette';
import Theme, { isTheme } from 'enums/Theme';
import storage, { STORAGE_KEYS } from 'helpers/storage';
import { getTheme, PALETTES } from 'theme';
import { TChildrenOnly } from 'types/common';

import { INITIAL_DISPATCH, INITIAL_STATE } from './ThemeProvider.constants';
import { TStoredAppearance, TThemeContext } from './ThemeProvider.types';

const themeContext = createContext<TThemeContext>({
  themeState: INITIAL_STATE,
  themeDispatch: INITIAL_DISPATCH,
});

function ThemeProvider({ children }: TChildrenOnly): ReactElement {
  const systemColorScheme = useColorScheme();
  const [selectedTheme, setTheme] = useState<Theme>(INITIAL_STATE.selectedTheme);
  const [selectedPalette, setPalette] = useState<Palette>(INITIAL_STATE.selectedPalette);
  const [isRestored, setIsRestored] = useState(false);

  const systemTheme = systemColorScheme === 'dark' ? Theme.DARK : Theme.LIGHT;
  const activeTheme = selectedTheme === Theme.SYSTEM ? systemTheme : selectedTheme;

  useEffect(() => {
    async function restoreAppearance() {
      const appearance = await storage.readStorage<TStoredAppearance>(STORAGE_KEYS.APPEARANCE);

      if (appearance && appearance.palette in PALETTES && isTheme(appearance.theme)) {
        setTheme(appearance.theme);
        setPalette(appearance.palette);
      }
    }

    restoreAppearance()
      .catch(NOOP)
      .finally(() => setIsRestored(true));
  }, []);

  function setSelectedTheme(theme: Theme) {
    setTheme(theme);
    storage.writeStorage<TStoredAppearance>(STORAGE_KEYS.APPEARANCE, {
      theme,
      palette: selectedPalette,
    });
  }

  function setSelectedPalette(palette: Palette) {
    setPalette(palette);
    storage.writeStorage<TStoredAppearance>(STORAGE_KEYS.APPEARANCE, {
      theme: selectedTheme,
      palette,
    });
  }

  const value: TThemeContext = {
    themeState: {
      selectedTheme,
      selectedPalette,
      activeTheme,
    },
    themeDispatch: {
      setSelectedTheme,
      setSelectedPalette,
    },
  };

  if (!isRestored) {
    return <></>;
  }

  return (
    <themeContext.Provider value={value}>
      <RestyleThemeProvider theme={getTheme(selectedPalette, activeTheme)}>
        {children}
      </RestyleThemeProvider>
    </themeContext.Provider>
  );
}

export default ThemeProvider;

export const useThemeContext = (): TThemeContext => useContext(themeContext);
