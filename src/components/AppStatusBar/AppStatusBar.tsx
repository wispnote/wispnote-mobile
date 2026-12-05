import React from 'react';
import { StatusBar } from 'expo-status-bar';

import { useThemeContext } from 'context/ThemeProvider';
import { getStatusBarStyleByTheme } from 'enums/Theme';

function AppStatusBar() {
  const { themeState } = useThemeContext();

  return <StatusBar style={getStatusBarStyleByTheme(themeState.activeTheme)} />;
}

export default AppStatusBar;
