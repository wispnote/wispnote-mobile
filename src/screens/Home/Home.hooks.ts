import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

import { useChatContext } from 'context/ChatProvider';

// Content shared from another app waits as a draft for the chat input. Home stays mounted under
// every other screen, so it is the one place that can take the user there whenever a share arrives.
function useOpenChatOnShare() {
  const navigation = useNavigation();
  const { chatState } = useChatContext();

  useEffect(() => {
    if (chatState.sharedDraft) {
      navigation.navigate('Chat');
    }
  }, [chatState.sharedDraft]);
}

export default useOpenChatOnShare;
