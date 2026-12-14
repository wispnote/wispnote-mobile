import React from 'react';

import Card from 'components/core/Card';
import Text from 'components/core/Text';

import { TGroupDetailAutomationProps } from '../GroupDetail.types';
import GroupDetailAutomationEmpty from './GroupDetailAutomationEmpty';
import GroupDetailAutomationRule from './GroupDetailAutomationRule';

function GroupDetailAutomation({ rule, onEditPress, ...rest }: TGroupDetailAutomationProps) {
  return (
    <Card pb="xs">
      <Text textId="label.automation" variant="textBodyBold" />
      {rule ? (
        <GroupDetailAutomationRule rule={rule} onEditPress={onEditPress} {...rest} />
      ) : (
        <GroupDetailAutomationEmpty onPress={onEditPress} />
      )}
    </Card>
  );
}

export default GroupDetailAutomation;
