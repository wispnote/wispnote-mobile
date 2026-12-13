import React from 'react';
import { StyleSheet } from 'react-native';

import DangerCardButton from 'components/DangerCardButton';
import ScrollView from 'components/ScrollView';

import { useMember } from 'api/auth';
import { useThemeContext } from 'context/ThemeProvider';
import useSemanticSearchSetting from 'hooks/useSemanticSearchSetting';
import useSignOut from 'hooks/useSignOut';
import spacing from 'theme/spacing';

import SettingsAccount from './views/SettingsAccount';
import SettingsPalettes from './views/SettingsPalettes';
import SettingsSearch from './views/SettingsSearch';
import SettingsTheme from './views/SettingsTheme';

function Settings() {
  const { data: member } = useMember();
  const { themeState, themeDispatch } = useThemeContext();
  const { signOut } = useSignOut();
  const {
    isSemanticSearchAvailable,
    isSemanticSearchEnabled,
    isUpdating,
    handleSemanticSearchChange,
  } = useSemanticSearchSetting();

  return (
    <ScrollView contentStyle={styles.content}>
      <SettingsAccount email={member?.email} />
      <SettingsPalettes
        selectedPalette={themeState.selectedPalette}
        onSelect={themeDispatch.setSelectedPalette}
      />
      <SettingsTheme
        selectedTheme={themeState.selectedTheme}
        onSelect={themeDispatch.setSelectedTheme}
      />
      {isSemanticSearchAvailable && (
        <SettingsSearch
          isEnabled={isSemanticSearchEnabled}
          isDisabled={isUpdating}
          onChange={handleSemanticSearchChange}
        />
      )}
      <DangerCardButton labelId="button.signOut" onPress={signOut} testID="signOutButton" />
    </ScrollView>
  );
}

export default Settings;

const styles = StyleSheet.create({
  content: {
    gap: spacing.l,
    paddingBottom: spacing.xl,
  },
});
