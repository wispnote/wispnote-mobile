import AutomationActionType from 'enums/AutomationActionType';

export type TAutomation = {
  id: string;
  ruleText?: string;
  enabled: boolean;
  actionType?: AutomationActionType;
  condition?: string;
  requiredGroupId?: string;
  requiredGroupTitle?: string;
  createdAt: string;
  updatedAt?: string;
};

export type TAutomationsFilterParams = {
  sortBy?: 'createdAt' | 'updatedAt';
  isAscending?: boolean;
  enabled?: boolean;
  requiredGroupId?: string;
};

export type TAutomationsListOptions = TAutomationsFilterParams & {
  size?: number;
};

export type TOpenAutomationGroupsOptions = {
  noteGroupIds: string[];
};

export type TAutomationDetailRequestParams = {
  automationId: string;
};

export type TCreateAutomationRequestParams = {
  ruleText?: string;
  actionType?: AutomationActionType;
  condition?: string;
  requiredGroupId?: string;
};

export type TUpdateAutomationRequestParams = TAutomationDetailRequestParams & {
  ruleText?: string;
  condition?: string;
};

export type TToggleAutomationRequestParams = TAutomationDetailRequestParams & {
  enabled: boolean;
};
