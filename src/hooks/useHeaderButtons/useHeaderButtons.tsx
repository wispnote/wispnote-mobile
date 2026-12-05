import React from 'react';

import { NavigationHeaderButtons } from 'components/Navigation';

import { THeaderButtonSpec } from './useHeaderButtons.types';

// Screens describe their header buttons as specs and pass the result to `navigation.setOptions`.
// `[]` clears a side. Nothing else sets `headerLeft` / `headerRight`.
function useHeaderButtons() {
  function renderLeftButtons(specs: THeaderButtonSpec[]) {
    return { headerLeft: () => <NavigationHeaderButtons specs={specs} /> };
  }

  function renderRightButtons(specs: THeaderButtonSpec[]) {
    return { headerRight: () => <NavigationHeaderButtons specs={specs} /> };
  }

  return {
    renderLeftButtons,
    renderRightButtons,
  };
}

export default useHeaderButtons;
