import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import ActivityIndicator from 'components/core/ActivityIndicator';
import Text from 'components/core/Text';

import { getButtonSize, getButtonTextColor } from './Button.helpers';
import { TButtonProps } from './Button.types';
import ButtonContainer from './views/ButtonContainer';

function Button({
  labelId,
  labelValues,
  leftIcon: LeftIcon,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled,
  block = true,
  glassTintColor,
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
        const textColor = getButtonTextColor({
          variant,
          pressed,
          disabled,
          loading,
          glassTintColor,
        });

        return (
          <ButtonContainer
            variant={variant}
            buttonSize={buttonSize}
            pressed={pressed}
            disabled={disabled}
            loading={loading}
            glassTintColor={glassTintColor}>
            {loading && <ActivityIndicator color={textColor} />}
            {!loading && LeftIcon && (
              <LeftIcon
                width={buttonSize.iconSize}
                height={buttonSize.iconSize}
                iconColor={textColor}
              />
            )}
            <Text
              textId={labelId}
              values={labelValues}
              variant={buttonSize.textVariant}
              color={textColor}
              numberOfLines={1}
            />
          </ButtonContainer>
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
