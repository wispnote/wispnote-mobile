import React, { useContext } from 'react';
import { HeaderHeightContext } from '@react-navigation/elements';
import { FlashList as NativeFlashList } from '@shopify/flash-list';

import Box from 'components/core/Box';

import { IS_ANDROID } from 'constants/platform';
import spacing from 'theme/spacing';

import {
  FLASH_LIST_DEFAULT_BACKGROUND,
  FLASH_LIST_DEFAULT_INSET_BEHAVIOR,
} from '../FlashList.constants';
import { TFlashListBaseProps } from '../FlashList.types';
import ItemSeparator from './ItemSeparator';

function FlashListBase<T>({
  backgroundColor = FLASH_LIST_DEFAULT_BACKGROUND,
  contentInsetAdjustmentBehavior = FLASH_LIST_DEFAULT_INSET_BEHAVIOR,
  paddingHorizontal = 'm',
  paddingTop = 'm',
  paddingBottom = 'm',
  navigationOffsetActivated = true,
  ...rest
}: TFlashListBaseProps<T>) {
  const headerHeight = useContext(HeaderHeightContext) ?? 0;
  const navigationOffset = IS_ANDROID && navigationOffsetActivated ? headerHeight : 0;

  return (
    <Box flex={1} backgroundColor={backgroundColor}>
      <NativeFlashList
        contentContainerStyle={{
          paddingHorizontal: spacing[paddingHorizontal],
          paddingTop: spacing[paddingTop] + navigationOffset,
          paddingBottom: spacing[paddingBottom],
        }}
        contentInsetAdjustmentBehavior={contentInsetAdjustmentBehavior}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={ItemSeparator}
        {...rest}
      />
    </Box>
  );
}

export default FlashListBase;
