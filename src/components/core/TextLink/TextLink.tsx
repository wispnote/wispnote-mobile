import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import ActivityIndicator from 'components/core/ActivityIndicator';
import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { TEXT_LINK_HIT_SLOP } from './TextLink.constants';
import { getTextLinkColor, getTextLinkOpacity, getTextLinkSize } from './TextLink.helpers';
import { TTextLinkProps } from './TextLink.types';

function TextLink({
  style,
  labelId,
  labelValues,
  labelProps,
  leftIcon: LeftIcon,
  leftIconProps,
  rightIcon: RightIcon,
  variant = 'default',
  size = 'medium',
  loading = false,
  block = false,
  bottomOutline = false,
  autoHeight = true,
  disabled,
  hitSlop = TEXT_LINK_HIT_SLOP,
  ...rest
}: TTextLinkProps) {
  const color = getTextLinkColor(variant);
  const textLinkSize = getTextLinkSize(size);

  return (
    <Pressable
      accessibilityRole="link"
      hitSlop={hitSlop}
      disabled={disabled || loading}
      style={[!block && styles.pressable, style]}
      {...rest}>
      {({ pressed }) => (
        <Box
          flexDirection="row"
          alignSelf={block ? 'center' : 'flex-start'}
          alignItems="center"
          gap="s"
          minHeight={autoHeight ? textLinkSize.minHeight : undefined}
          opacity={getTextLinkOpacity({ pressed, disabled, loading })}>
          {loading && (
            <Box
              alignItems="center"
              justifyContent="center"
              width={textLinkSize.iconSize}
              height={textLinkSize.iconSize}>
              <ActivityIndicator size="small" color={color} />
            </Box>
          )}
          {!loading && LeftIcon && (
            <LeftIcon
              width={textLinkSize.iconSize}
              height={textLinkSize.iconSize}
              iconColor={color}
              {...leftIconProps}
            />
          )}
          <Text
            textId={labelId}
            values={labelValues}
            variant={textLinkSize.textVariant}
            color={color}
            textDecorationLine={bottomOutline ? 'underline' : 'none'}
            numberOfLines={1}
            {...labelProps}
          />
          {RightIcon && (
            <RightIcon
              width={textLinkSize.iconSize}
              height={textLinkSize.iconSize}
              iconColor={color}
            />
          )}
        </Box>
      )}
    </Pressable>
  );
}

export default memo(TextLink);

const styles = StyleSheet.create({
  pressable: {
    alignSelf: 'flex-start',
  },
});
