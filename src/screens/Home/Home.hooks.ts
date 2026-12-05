import { useEffect, useLayoutEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

import { LogOut01Icon } from 'components/Icons';

import { useChatContext } from 'context/ChatProvider';
import useHeaderButtons from 'hooks/useHeaderButtons';
import useSignOut from 'hooks/useSignOut';

export function useHomeHeader() {
  const navigation = useNavigation();
  const { renderRightButtons } = useHeaderButtons();
  const { signOut } = useSignOut();

  useLayoutEffect(() => {
    navigation.setOptions(
      renderRightButtons([
        {
          type: 'button',
          icon: LogOut01Icon,
          onPress: signOut,
          accessibilityLabel: 'signOutButton',
        },
      ])
    );
  }, []);
}

// Content shared from another app waits as a draft for the chat input. Home stays mounted under
// every other screen, so it is the one place that can take the user there whenever a share arrives.
export function useOpenChatOnShare() {
  const navigation = useNavigation();
  const { chatState } = useChatContext();

  useEffect(() => {
    if (chatState.sharedDraft) {
      navigation.navigate('Chat');
    }
  }, [chatState.sharedDraft]);
}
