import React from 'react';
import { StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import Card from 'components/core/Card';
import { PlusIcon } from 'components/Icons';

import { TNoteDetailGroupsProps } from '../NoteDetail.types';
import NoteDetailGroupRow from './NoteDetailGroupRow';
import NoteDetailRow from './NoteDetailRow';

function NoteDetailGroups({ items, onGroupPress, onAddPress }: TNoteDetailGroupsProps) {
  const hasGroups = items.length > 0;

  return (
    <Card py="xs">
      {items.map((item) => (
        <NoteDetailGroupRow key={item.noteGroup.id} item={item} onPress={onGroupPress} />
      ))}
      <Box borderTopWidth={hasGroups ? StyleSheet.hairlineWidth : 0} borderColor="borderDivider">
        <NoteDetailRow
          icon={PlusIcon}
          iconColor="accent"
          titleId={hasGroups ? 'button.addToAnotherGroup' : 'button.addToGroup'}
          titleColor="accent"
          onPress={onAddPress}
          testID="noteDetailAddToGroupRow"
        />
      </Box>
    </Card>
  );
}

export default NoteDetailGroups;
