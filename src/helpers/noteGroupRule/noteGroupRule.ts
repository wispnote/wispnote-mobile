import { TAutomation } from 'api/automations/automations.types';

export function isManualAutomation(automation: TAutomation): boolean {
  return !automation.ruleText;
}

export function getNoteGroupRule(automations: TAutomation[]): TAutomation | undefined {
  return automations.find(isManualAutomation) ?? automations[0];
}
