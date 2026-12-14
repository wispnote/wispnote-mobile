import { isManualAutomation } from 'helpers/noteGroupRule';

import { TGetAutomationRuleLineParams } from './GroupDetail.types';

function lowerFirst(text: string): string {
  return `${text.charAt(0).toLowerCase()}${text.slice(1)}`;
}

export function getAutomationRuleLine({
  rule,
  isEnabled,
  t,
}: TGetAutomationRuleLineParams): string {
  if (isManualAutomation(rule)) {
    return t(
      isEnabled
        ? 'screens.groupDetail.automation.rule'
        : 'screens.groupDetail.automation.rulePaused',
      { condition: lowerFirst(rule.condition ?? '') }
    );
  }

  return isEnabled
    ? (rule.ruleText ?? '')
    : t('screens.groupDetail.automation.paused', { rule: rule.ruleText });
}
