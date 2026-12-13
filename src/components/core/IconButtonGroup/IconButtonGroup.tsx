import React, { memo, useState } from 'react';
import { Pressable } from 'react-native';

import Box from 'components/core/Box';
import GlassView from 'components/core/GlassView';

import { getIconButtonSize } from 'components/core/IconButton/IconButton.helpers';

import { TIconButtonGroupProps } from './IconButtonGroup.types';

function IconButtonGroup({ buttons, size = 'medium' }: TIconButtonGroupProps) {
  const [pressed, setPressed] = useState(false);
  const buttonSize = getIconButtonSize(size);

  return (
    <GlassView
      flexDirection="row"
      alignItems="center"
      alignSelf="flex-start"
      gap="s"
      borderRadius={buttonSize.size / 2}
      fallbackTintColor="glassFallbackFill"
      isInteractive
      pressed={pressed}>
      {buttons.map(({ icon: Icon, onPress, accessibilityLabel, testID }, index) => (
        <Pressable
          key={index}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          testID={testID}
          onPress={onPress}
          onPressIn={() => setPressed(true)}
          onPressOut={() => setPressed(false)}>
          <Box
            width={buttonSize.size}
            height={buttonSize.size}
            alignItems="center"
            justifyContent="center">
            <Icon
              width={buttonSize.iconSize}
              height={buttonSize.iconSize}
              iconColor="textPrimary"
            />
          </Box>
        </Pressable>
      ))}
    </GlassView>
  );
}

export default memo(IconButtonGroup);
