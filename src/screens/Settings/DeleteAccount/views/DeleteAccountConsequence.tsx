import React from 'react';
import { StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { XCloseIcon } from 'components/Icons';

import {
  DELETE_ACCOUNT_CONSEQUENCE_ICON_SIZE,
  DELETE_ACCOUNT_CONSEQUENCE_MIN_HEIGHT,
} from '../DeleteAccount.constants';
import { TDeleteAccountConsequenceProps } from '../DeleteAccount.types';

function DeleteAccountConsequence({ textId, hasDivider }: TDeleteAccountConsequenceProps) {
  return (
    <Box
      flexDirection="row"
      alignItems="center"
      gap="sm"
      minHeight={DELETE_ACCOUNT_CONSEQUENCE_MIN_HEIGHT}
      px="m"
      py="sm"
      borderBottomWidth={hasDivider ? StyleSheet.hairlineWidth : 0}
      borderColor="borderDivider">
      <XCloseIcon
        width={DELETE_ACCOUNT_CONSEQUENCE_ICON_SIZE}
        height={DELETE_ACCOUNT_CONSEQUENCE_ICON_SIZE}
        iconColor="statusErrorPrimary"
      />
      <Box flex={1}>
        <Text textId={textId} variant="textBodySub" />
      </Box>
    </Box>
  );
}

export default DeleteAccountConsequence;
