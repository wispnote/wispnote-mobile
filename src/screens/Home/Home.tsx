import React from 'react';

import ChatPreviewItem from 'components/ChatPreviewItem';
import ScrollView from 'components/ScrollView';

import { useChatContext } from 'context/ChatProvider';
import { TNavigationProps } from 'screens/AppNavigation.types';

import { useHomeHeader, useOpenChatOnShare } from './Home.hooks';

function Home({ navigation }: TNavigationProps<'Home'>) {
  const { chatState } = useChatContext();
  const lastMessage = chatState.messages[chatState.messages.length - 1];

  useHomeHeader();
  useOpenChatOnShare();

  return (
    <ScrollView>
      <ChatPreviewItem lastMessage={lastMessage} onPress={() => navigation.navigate('Chat')} />
    </ScrollView>
  );
}

export default Home;
