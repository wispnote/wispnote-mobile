import React from 'react';

import Box from 'components/core/Box';
import { Globe01Icon, Link03Icon } from 'components/Icons';

import { TSourceDetailActionsProps } from '../SourceDetail.types';
import SourceDetailActionButton from './SourceDetailActionButton';

function SourceDetailActions({ onOpenPress, onCopyPress }: TSourceDetailActionsProps) {
  return (
    <Box flexDirection="row" justifyContent="center" gap="xxl">
      <SourceDetailActionButton
        icon={Globe01Icon}
        labelId="button.open"
        onPress={onOpenPress}
        testID="sourceOpenButton"
      />
      <SourceDetailActionButton
        icon={Link03Icon}
        labelId="button.copyLink"
        onPress={onCopyPress}
        testID="sourceCopyLinkButton"
      />
    </Box>
  );
}

export default SourceDetailActions;
