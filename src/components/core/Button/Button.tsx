import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import ActivityIndicator from 'components/core/ActivityIndicator';
import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { BUTTON_DISABLED_OPACITY } from './Button.constants';
import { getButtonSize, getButtonStyle } from './Button.helpers';
import { TButtonProps } from './Button.types';

function Button({
  labelId,
  labelValues,
  leftIcon: LeftIcon,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled,
  block = true,
  ...rest
}: TButtonProps) {
  const buttonSize = getButtonSize(size);

  return (
    <Pressable
      accessibilityRole="button"
      style={!block && styles.fitButton}
      disabled={disabled || loading}
      {...rest}>
      {({ pressed }) => {
        const buttonStyle = getButtonStyle({ variant, pressed, disabled, loading });

        return (
          <Box
            flexDirection="row"
            alignItems="center"
            justifyContent="center"
            gap="s"
            minHeight={buttonSize.minHeight}
            px={buttonSize.paddingHorizontal}
            borderRadius={buttonSize.borderRadius}
            backgroundColor={buttonStyle.background}
            opacity={disabled ? BUTTON_DISABLED_OPACITY : 1}>
            {loading && <ActivityIndicator color={buttonStyle.text} />}
            {!loading && LeftIcon && (
              <LeftIcon
                width={buttonSize.iconSize}
                height={buttonSize.iconSize}
                iconColor={buttonStyle.text}
              />
            )}
            <Text
              textId={labelId}
              values={labelValues}
              variant={buttonSize.textVariant}
              color={buttonStyle.text}
              numberOfLines={1}
            />
          </Box>
        );
      }}
    </Pressable>
  );
}

export default memo(Button);

const styles = StyleSheet.create({
  fitButton: {
    alignSelf: 'flex-start',
  },
});
