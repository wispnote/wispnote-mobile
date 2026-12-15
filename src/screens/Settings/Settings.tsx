import React from 'react';
import { StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import TextLink from 'components/core/TextLink';
import CardButton from 'components/CardButton';
import { Trash01Icon } from 'components/Icons';
import ScrollView from 'components/ScrollView';

import { useMember } from 'api/auth';
import { useThemeContext } from 'context/ThemeProvider';
import useAiSettings from 'hooks/useAiSettings';
import useSignOut from 'hooks/useSignOut';
import { TNavigationProps } from 'screens/AppNavigation.types';
import spacing from 'theme/spacing';

import SettingsAccount from './views/SettingsAccount';
import SettingsAi from './views/SettingsAi';
import SettingsLegal from './views/SettingsLegal';
import SettingsPalettes from './views/SettingsPalettes';
import SettingsTheme from './views/SettingsTheme';

function Settings({ navigation }: TNavigationProps<'Settings'>) {
  const { data: member } = useMember();
  const { themeState, themeDispatch } = useThemeContext();
  const { signOut } = useSignOut();
  const {
    isAvailable: isAiSettingsAvailable,
    isAiProcessingEnabled,
    isSemanticSearchAvailable,
    isSemanticSearchEnabled,
    isUpdating,
    handleAiProcessingChange,
    handleSemanticSearchChange,
  } = useAiSettings();

  function handleDeleteAccountPress() {
    navigation.navigate('DeleteAccount');
  }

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
      {isAiSettingsAvailable && (
        <SettingsAi
          isAiProcessingEnabled={isAiProcessingEnabled}
          isSemanticSearchAvailable={isSemanticSearchAvailable}
          isSemanticSearchEnabled={isSemanticSearchEnabled}
          isUpdating={isUpdating}
          onAiProcessingChange={handleAiProcessingChange}
          onSemanticSearchChange={handleSemanticSearchChange}
        />
      )}
      <SettingsLegal />
      <Box gap="l">
        <CardButton labelId="button.signOut" onPress={signOut} testID="signOutButton" />
        <TextLink
          labelId="button.deleteAccount"
          leftIcon={Trash01Icon}
          variant="danger"
          block
          onPress={handleDeleteAccountPress}
          testID="deleteAccountButton"
        />
      </Box>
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
