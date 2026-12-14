import { TFunction } from 'i18next';

import { TAutomation } from 'api/automations/automations.types';

export type TUseGroupDetailParams = {
  noteGroupId: string;
};

export type TGroupDetailAutomationProps = {
  rule?: TAutomation;
  isEnabled: boolean;
  isEditable: boolean;
  isToggling: boolean;
  onToggle: (enabled: boolean) => void;
  onEditPress: () => void;
};

export type TGroupDetailAutomationRuleProps = TGroupDetailAutomationProps & {
  rule: TAutomation;
};

export type TGroupDetailAutomationEmptyProps = {
  onPress: () => void;
};

export type TGetAutomationRuleLineParams = {
  rule: TAutomation;
  isEnabled: boolean;
  t: TFunction;
};
