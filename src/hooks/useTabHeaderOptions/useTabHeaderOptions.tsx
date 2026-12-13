import React, { useLayoutEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

import { NavigationHeaderProfile } from 'components/Navigation';

import useHeaderButtons from 'hooks/useHeaderButtons';

function useTabHeaderOptions() {
  const navigation = useNavigation();
  const { renderLeftButtons } = useHeaderButtons();

  useLayoutEffect(() => {
    navigation.setOptions(
      renderLeftButtons([
        {
          type: 'custom',
          element: <NavigationHeaderProfile onPress={() => navigation.navigate('Settings')} />,
        },
      ])
    );
  }, []);
}

export default useTabHeaderOptions;
