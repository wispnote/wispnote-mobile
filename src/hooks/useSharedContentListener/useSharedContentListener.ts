import { useEffect } from 'react';
import { Linking } from 'react-native';

import { useChatContext } from 'context/ChatProvider';
import { parseSharedContentUrl, toChatDraft } from 'helpers/sharedContent';

// Receives what another app shared (the native side turns it into a wispnote://share link) and
// leaves it as a draft for the chat input. It is kept until the chat screen shows it, so a share
// that arrives while signed out is still there after sign-in.
function useSharedContentListener() {
  const { chatDispatch } = useChatContext();

  useEffect(() => {
    function handleUrl(url?: string | null) {
      const sharedContent = parseSharedContentUrl(url);

      if (sharedContent) {
        chatDispatch.setSharedDraft(toChatDraft(sharedContent));
      }
    }

    Linking.getInitialURL().then(handleUrl);

    const subscription = Linking.addEventListener('url', ({ url }) => handleUrl(url));

    return () => subscription.remove();
  }, []);
}

export default useSharedContentListener;
