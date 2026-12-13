import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';

import {
  SEGMENTED_CONTROL_BORDER_RADIUS,
  SEGMENTED_CONTROL_OPTION_BORDER_RADIUS,
  SEGMENTED_CONTROL_OPTION_HEIGHT,
} from './SegmentedControl.constants';
import { TSegmentedControlProps } from './SegmentedControl.types';

function SegmentedControl<T>({ options, value, onChange }: TSegmentedControlProps<T>) {
  function handleOptionPress(optionValue: T) {
    if (optionValue !== value) {
      onChange(optionValue);
    }
  }

  return (
    <Box
      flexDirection="row"
      p="xs"
      borderRadius={SEGMENTED_CONTROL_BORDER_RADIUS}
      backgroundColor="backgroundSecondaryActive">
      {options.map((option) => {
        const isSelected = option.value === value;

        return (
          <Pressable
            key={option.labelId}
            style={styles.option}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            onPress={() => handleOptionPress(option.value)}
            testID={`segmentedControlOption-${option.labelId}`}>
            <Box
              key={String(isSelected)}
              height={SEGMENTED_CONTROL_OPTION_HEIGHT}
              alignItems="center"
              justifyContent="center"
              borderRadius={SEGMENTED_CONTROL_OPTION_BORDER_RADIUS}
              backgroundColor={isSelected ? 'backgroundTertiary' : 'transparent'}>
              <Text
                textId={option.labelId}
                variant={isSelected ? 'textBodySubBold' : 'textBodySub'}
                color={isSelected ? 'textPrimary' : 'textSecondary'}
              />
            </Box>
          </Pressable>
        );
      })}
    </Box>
  );
}

export default SegmentedControl;

const styles = StyleSheet.create({
  option: {
    flex: 1,
  },
});
