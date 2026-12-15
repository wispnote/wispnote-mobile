import React from 'react';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { formatCountdown, toCodeLifetimeMinutes } from '../VerifyEmail.helpers';
import { TVerifyEmailCountdownProps } from '../VerifyEmail.types';

function VerifyEmailCountdown({ secondsLeft, codeLifetime }: TVerifyEmailCountdownProps) {
  if (secondsLeft === undefined) {
    return null;
  }

  if (secondsLeft === 0) {
    return (
      <Box gap="xs" testID="verifyEmailExpired">
        <Text
          textId="screens.verifyEmail.expired"
          variant="textBodySubBold"
          color="statusErrorPrimary"
        />
        {codeLifetime !== undefined && (
          <Text
            textId="screens.verifyEmail.expiredHint"
            values={{ count: toCodeLifetimeMinutes(codeLifetime) }}
            variant="textBodySub"
            color="textSecondary"
          />
        )}
      </Box>
    );
  }

  return (
    <Text
      textId="screens.verifyEmail.expiresIn"
      values={{ time: formatCountdown(secondsLeft) }}
      variant="textBodySub"
      color="textTertiary"
      testID="verifyEmailCountdown"
    />
  );
}

export default VerifyEmailCountdown;
