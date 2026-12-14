import React from 'react';

import Card from 'components/core/Card';
import { PlusIcon } from 'components/Icons';

import { TNoteDetailGroupsProps } from '../NoteDetail.types';
import NoteDetailRow from './NoteDetailRow';

function NoteDetailGroups({ onAddPress }: TNoteDetailGroupsProps) {
  return (
    <Card py="xs">
      <NoteDetailRow
        icon={PlusIcon}
        iconColor="accent"
        titleId="button.addToGroup"
        titleColor="accent"
        onPress={onAddPress}
        testID="noteDetailAddToGroupRow"
      />
    </Card>
  );
}

export default NoteDetailGroups;
