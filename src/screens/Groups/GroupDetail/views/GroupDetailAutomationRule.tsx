import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import SwitchButton from 'components/core/SwitchButton';
import Text from 'components/core/Text';
import { ZapIcon } from 'components/Icons';

import {
  AUTOMATION_EDIT_HIT_SLOP,
  AUTOMATION_ROW_MIN_HEIGHT,
  AUTOMATION_RULE_MAX_LINES,
} from '../GroupDetail.constants';
import { getAutomationRuleLine } from '../GroupDetail.helpers';
import { TGroupDetailAutomationRuleProps } from '../GroupDetail.types';

function GroupDetailAutomationRule({
  rule,
  isEnabled,
  isEditable,
  isToggling,
  onToggle,
  onEditPress,
}: TGroupDetailAutomationRuleProps) {
  const { t } = useTranslation();

  return (
    <Box
      flexDirection="row"
      alignItems="center"
      gap="sm"
      minHeight={AUTOMATION_ROW_MIN_HEIGHT}
      py="sm">
      <Avatar
        size="small"
        icon={ZapIcon}
        iconColor="textSecondary"
        backgroundColor="backgroundSecondary"
        borderColor="transparent"
      />
      <Box flex={1} gap="xxs">
        <Text
          color={isEnabled ? 'textPrimary' : 'textTertiary'}
          numberOfLines={AUTOMATION_RULE_MAX_LINES}
          testID="groupAutomationRuleText">
          {getAutomationRuleLine({ rule, isEnabled, t })}
        </Text>
        {isEditable && (
          <Pressable
            accessibilityRole="button"
            hitSlop={AUTOMATION_EDIT_HIT_SLOP}
            style={styles.fit}
            onPress={onEditPress}
            testID="groupAutomationChangeButton">
            <Text
              textId="screens.groupDetail.automation.change"
              variant="textBodySub"
              color="accent"
            />
          </Pressable>
        )}
      </Box>
      <SwitchButton
        value={isEnabled}
        disabled={isToggling}
        accessibilityLabel={t('label.automation')}
        onValueChange={onToggle}
        testID="groupAutomationSwitch"
      />
    </Box>
  );
}

export default GroupDetailAutomationRule;

const styles = StyleSheet.create({
  fit: {
    alignSelf: 'flex-start',
  },
});
