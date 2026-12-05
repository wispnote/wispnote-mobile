import React, { memo } from 'react';
import { Pressable } from 'react-native';

import ActivityIndicator from 'components/core/ActivityIndicator';
import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { TEXT_LINK_HIT_SLOP, TEXT_LINK_PRESSED_OPACITY } from './TextLink.constants';
import { TTextLinkProps } from './TextLink.types';

function TextLink({
  labelId,
  labelValues,
  labelProps,
  loading = false,
  disabled,
  ...rest
}: TTextLinkProps) {
  return (
    <Pressable
      accessibilityRole="link"
      hitSlop={TEXT_LINK_HIT_SLOP}
      disabled={disabled || loading}
      {...rest}>
      {({ pressed }) => (
        <Box
          flexDirection="row"
          alignItems="center"
          gap="xs"
          opacity={pressed || disabled ? TEXT_LINK_PRESSED_OPACITY : 1}>
          {loading && <ActivityIndicator size="small" />}
          <Text
            textId={labelId}
            values={labelValues}
            variant="textBodySubBold"
            color="textLink"
            textDecorationLine="underline"
            {...labelProps}
          />
        </Box>
      )}
    </Pressable>
  );
}

export default memo(TextLink);
