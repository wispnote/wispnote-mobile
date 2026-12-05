import React, { memo, ReactElement } from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { TFormErrorLabelProps } from './FormErrorLabel.types';

function FormErrorLabel({ textId, textProps, ...rest }: TFormErrorLabelProps): ReactElement {
  return (
    <Box mt="xs" pl="xs" {...rest}>
      <Text textId={textId} color="statusErrorPrimary" variant="textBodySmall" {...textProps} />
    </Box>
  );
}

export default memo(FormErrorLabel);
