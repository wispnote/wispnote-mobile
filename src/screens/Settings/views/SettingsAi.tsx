import React from 'react';

import { TSettingsAiProps } from '../Settings.types';
import SettingsSection from './SettingsSection';
import SettingsSwitchRow from './SettingsSwitchRow';

function SettingsAi({
  isAiProcessingEnabled,
  isSemanticSearchAvailable,
  isSemanticSearchEnabled,
  isUpdating,
  onAiProcessingChange,
  onSemanticSearchChange,
}: TSettingsAiProps) {
  return (
    <SettingsSection titleId="label.ai">
      <SettingsSwitchRow
        titleId="screens.settings.aiProcessing.title"
        descriptionId="screens.settings.aiProcessing.description"
        value={isAiProcessingEnabled}
        disabled={isUpdating}
        hasDivider={isSemanticSearchAvailable}
        onChange={onAiProcessingChange}
        testID="aiProcessingSwitch"
      />
      {isSemanticSearchAvailable && (
        <SettingsSwitchRow
          titleId="screens.settings.semanticSearch.title"
          descriptionId="screens.settings.semanticSearch.description"
          value={isSemanticSearchEnabled}
          disabled={isUpdating || !isAiProcessingEnabled}
          onChange={onSemanticSearchChange}
          testID="semanticSearchSwitch"
        />
      )}
    </SettingsSection>
  );
}

export default SettingsAi;
