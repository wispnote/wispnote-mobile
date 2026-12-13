import React from 'react';

import Button from 'components/core/Button';
import { LogOut01Icon } from 'components/Icons';
import ScrollView from 'components/ScrollView';

import useSignOut from 'hooks/useSignOut';

function Settings() {
  const { signOut } = useSignOut();

  return (
    <ScrollView>
      <Button
        labelId="button.signOut"
        variant="secondary"
        leftIcon={LogOut01Icon}
        onPress={signOut}
        testID="signOutButton"
      />
    </ScrollView>
  );
}

export default Settings;
