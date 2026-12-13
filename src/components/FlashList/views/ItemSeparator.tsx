import React, { memo } from 'react';

import Box from 'components/core/Box';

import { FLASH_LIST_ITEM_GAP } from '../FlashList.constants';

function ItemSeparator() {
  return <Box height={FLASH_LIST_ITEM_GAP} />;
}

export default memo(ItemSeparator);
