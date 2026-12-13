import React, { memo } from 'react';
import { StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import { CARD_BORDER_RADIUS } from 'components/core/Card/Card.constants';

import { TListItemCardProps } from '../FlashList.types';

function ListItemCard({ isFirstItem, isLastItem, children }: TListItemCardProps) {
  return (
    <Box
      px="m"
      backgroundColor="backgroundTertiary"
      style={[isFirstItem && styles.firstItem, isLastItem && styles.lastItem]}>
      {children}
    </Box>
  );
}

export default memo(ListItemCard);

const styles = StyleSheet.create({
  firstItem: {
    borderTopLeftRadius: CARD_BORDER_RADIUS,
    borderTopRightRadius: CARD_BORDER_RADIUS,
  },
  lastItem: {
    borderBottomLeftRadius: CARD_BORDER_RADIUS,
    borderBottomRightRadius: CARD_BORDER_RADIUS,
  },
});
