import React, { createContext, ReactElement, useContext, useMemo, useRef } from 'react';
import { StyleSheet } from 'react-native';
import { BlurTargetView } from 'expo-blur';

import Box from 'components/core/Box';

import { TChildrenOnly } from 'types/common';

import { INITIAL_STATE } from './BlurTargetProvider.constants';
import { TBlurTargetContext, TBlurTargetView } from './BlurTargetProvider.types';

const blurTargetContext = createContext<TBlurTargetContext>({
  blurTargetState: INITIAL_STATE,
});

function BlurTargetProvider({ children }: TChildrenOnly): ReactElement {
  const blurTargetRef = useRef<TBlurTargetView>(null);

  const value = useMemo(() => ({ blurTargetState: { blurTargetRef } }), []);

  return (
    <blurTargetContext.Provider value={value}>
      <BlurTargetView ref={blurTargetRef} style={styles.target}>
        <Box
          position="absolute"
          left={0}
          right={0}
          top={0}
          bottom={0}
          backgroundColor="backgroundPrimary"
        />
        {children}
      </BlurTargetView>
    </blurTargetContext.Provider>
  );
}

export const useBlurTargetContext = (): TBlurTargetContext => useContext(blurTargetContext);

export default BlurTargetProvider;

const styles = StyleSheet.create({
  target: {
    flex: 1,
  },
});
