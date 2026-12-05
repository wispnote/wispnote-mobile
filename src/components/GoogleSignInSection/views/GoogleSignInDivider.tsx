import React from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

function GoogleSignInDivider() {
  return (
    <Box flexDirection="row" alignItems="center" gap="s">
      <Box flex={1} height={1} backgroundColor="borderDivider" />
      <Text textId="label.or" variant="textBodySmall" color="textTertiary" />
      <Box flex={1} height={1} backgroundColor="borderDivider" />
    </Box>
  );
}

export default GoogleSignInDivider;
