import React from 'react';

import Box from 'components/core/Box';

import { CARD_BORDER_RADIUS, CARD_BORDER_WIDTH } from './Card.constants';
import { TCardProps } from './Card.types';

function Card({ children, ...rest }: TCardProps) {
  return (
    <Box
      p="m"
      borderRadius={CARD_BORDER_RADIUS}
      borderWidth={CARD_BORDER_WIDTH}
      borderColor="borderDivider"
      backgroundColor="backgroundTertiary"
      {...rest}>
      {children}
    </Box>
  );
}

export default Card;
