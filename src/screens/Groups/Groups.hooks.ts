import { useLayoutEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

import useHeaderButtons from 'hooks/useHeaderButtons';

function useGroupsHeader() {
  const navigation = useNavigation();
  const { renderRightButtons } = useHeaderButtons();

  useLayoutEffect(() => {
    navigation.setOptions(
      renderRightButtons([
        { type: 'button', icon: 'plusIcon', onPress: () => navigation.navigate('GroupCreate') },
      ])
    );
  }, []);
}

export default useGroupsHeader;
