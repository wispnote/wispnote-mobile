import { TAutomation } from 'api/automations/automations.types';

export type TUseGroupAutomationParams = {
  noteGroupId: string;
};

export type TUseHandleGroupAutomationParams = TUseGroupAutomationParams & {
  rule?: TAutomation;
};
