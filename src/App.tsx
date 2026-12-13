import React, { createRef, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { QueryClientProvider } from '@tanstack/react-query';

import AppStatusBar from 'components/AppStatusBar';
import Toaster from 'components/core/Toaster';
import { TToasterRef } from 'components/core/Toaster/Toaster.types';
import PopconfirmModal from 'components/PopconfirmModal';
import { TPopconfirmModalRef } from 'components/PopconfirmModal/PopconfirmModal.types';

import AuthProvider from 'context/AuthProvider';
import ChatProvider from 'context/ChatProvider';
import ThemeProvider from 'context/ThemeProvider';
import AppNavigation from 'screens/AppNavigation';

import 'configs/i18n';
import createQueryClient from 'configs/queryClient';

export const popconfirmRef = createRef<TPopconfirmModalRef>();
export const toasterRef = createRef<TToasterRef>();

function App() {
  const queryClient = useMemo(() => createQueryClient(), []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <QueryClientProvider client={queryClient}>
        <KeyboardProvider>
          <ThemeProvider>
            <AuthProvider>
              <ChatProvider>
                <SafeAreaProvider>
                  <BottomSheetModalProvider>
                    <AppStatusBar />
                    <AppNavigation />
                    <PopconfirmModal ref={popconfirmRef} />
                    <Toaster ref={toasterRef} />
                  </BottomSheetModalProvider>
                </SafeAreaProvider>
              </ChatProvider>
            </AuthProvider>
          </ThemeProvider>
        </KeyboardProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}

export default App;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
