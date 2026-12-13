import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { CheckIcon } from 'components/Icons';

import { getLabelIdByPalette } from 'enums/Palette';
import { PALETTES } from 'theme';

import {
  PALETTE_CHECK_ICON_SIZE,
  PALETTE_SWATCH_BORDER_RADIUS,
  PALETTE_SWATCH_HEIGHT,
  PALETTE_SWATCH_WIDTH,
  SETTINGS_ROW_MIN_HEIGHT,
  SETTINGS_ROW_PRESSED_OPACITY,
} from '../Settings.constants';
import { TSettingsPaletteItemProps } from '../Settings.types';

function SettingsPaletteItem({
  palette,
  isSelected,
  hasDivider,
  onPress,
}: TSettingsPaletteItemProps) {
  function handlePress() {
    onPress(palette);
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      onPress={handlePress}
      testID={`paletteItem-${palette}`}>
      {({ pressed }) => (
        <Box
          flexDirection="row"
          alignItems="center"
          gap="sm"
          minHeight={SETTINGS_ROW_MIN_HEIGHT}
          px="m"
          borderBottomWidth={hasDivider ? StyleSheet.hairlineWidth : 0}
          borderColor="borderDivider"
          opacity={pressed ? SETTINGS_ROW_PRESSED_OPACITY : 1}>
          <Box
            flexDirection="row"
            width={PALETTE_SWATCH_WIDTH}
            height={PALETTE_SWATCH_HEIGHT}
            borderRadius={PALETTE_SWATCH_BORDER_RADIUS}
            overflow="hidden">
            {PALETTES[palette].swatch.map((color) => (
              <Box key={color} flex={1} style={{ backgroundColor: color }} />
            ))}
          </Box>
          <Box flex={1}>
            <Text textId={getLabelIdByPalette(palette)} />
          </Box>
          {isSelected && (
            <CheckIcon
              width={PALETTE_CHECK_ICON_SIZE}
              height={PALETTE_CHECK_ICON_SIZE}
              iconColor="accent"
            />
          )}
        </Box>
      )}
    </Pressable>
  );
}

export default SettingsPaletteItem;
