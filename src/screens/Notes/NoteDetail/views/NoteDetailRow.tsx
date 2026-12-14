import React from 'react';

import Avatar from 'components/core/Avatar';

import { TNoteDetailRowProps } from '../NoteDetail.types';
import NoteDetailRowBase from './NoteDetailRowBase';

function NoteDetailRow({ icon, iconColor = 'textSecondary', ...rest }: TNoteDetailRowProps) {
  return (
    <NoteDetailRowBase
      {...rest}
      left={
        <Avatar
          size="small"
          icon={icon}
          iconColor={iconColor}
          backgroundColor="backgroundSecondary"
          borderColor="transparent"
        />
      }
    />
  );
}

export default NoteDetailRow;
