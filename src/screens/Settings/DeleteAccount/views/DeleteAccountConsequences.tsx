import React from 'react';

import Card from 'components/core/Card';

import { DELETE_ACCOUNT_CONSEQUENCES } from '../DeleteAccount.constants';
import DeleteAccountConsequence from './DeleteAccountConsequence';

function DeleteAccountConsequences() {
  return (
    <Card p="none" overflow="hidden" mb="l">
      {DELETE_ACCOUNT_CONSEQUENCES.map((textId, index) => (
        <DeleteAccountConsequence
          key={textId}
          textId={textId}
          hasDivider={index < DELETE_ACCOUNT_CONSEQUENCES.length - 1}
        />
      ))}
    </Card>
  );
}

export default DeleteAccountConsequences;
