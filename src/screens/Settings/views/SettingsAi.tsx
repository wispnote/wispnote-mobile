import React from 'react';

import useAiProcessingSetting from 'hooks/useAiProcessingSetting';
import useSemanticSearchSetting from 'hooks/useSemanticSearchSetting';

import SettingsSection from './SettingsSection';
import SettingsSwitchRow from './SettingsSwitchRow';

function SettingsAi() {
  const {
    isAiProcessingAvailable,
    isAiProcessingEnabled,
    isUpdating: isAiProcessingUpdating,
    handleAiProcessingChange,
  } = useAiProcessingSetting();
  const {
    isSemanticSearchAvailable,
    isSemanticSearchEnabled,
    isUpdating: isSemanticSearchUpdating,
    handleSemanticSearchChange,
  } = useSemanticSearchSetting();
  const isUpdating = isAiProcessingUpdating || isSemanticSearchUpdating;

  if (!isAiProcessingAvailable) {
    return null;
  }

  return (
    <SettingsSection titleId="label.ai">
      <SettingsSwitchRow
        titleId="screens.settings.aiProcessing.title"
        descriptionId="screens.settings.aiProcessing.description"
        value={isAiProcessingEnabled}
        disabled={isUpdating}
        hasDivider={isSemanticSearchAvailable}
        onChange={handleAiProcessingChange}
        testID="aiProcessingSwitch"
      />
      {isSemanticSearchAvailable && (
        <SettingsSwitchRow
          titleId="screens.settings.semanticSearch.title"
          descriptionId="screens.settings.semanticSearch.description"
          value={isAiProcessingEnabled && isSemanticSearchEnabled}
          disabled={isUpdating || !isAiProcessingEnabled}
          onChange={handleSemanticSearchChange}
          testID="semanticSearchSwitch"
        />
      )}
    </SettingsSection>
  );
}

export default SettingsAi;
