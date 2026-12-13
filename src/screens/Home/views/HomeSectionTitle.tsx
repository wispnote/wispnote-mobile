import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { ArrowRightIcon } from 'components/Icons';

import { SECTION_TITLE_ICON_SIZE, SECTION_TITLE_PRESSED_OPACITY } from '../Home.constants';
import { THomeSectionTitleProps } from '../Home.types';

function HomeSectionTitle({ titleId, onPress, testID }: THomeSectionTitleProps) {
  return (
    <Pressable accessibilityRole="button" style={styles.fit} onPress={onPress} testID={testID}>
      {({ pressed }) => (
        <Box
          flexDirection="row"
          alignItems="center"
          gap="xs"
          opacity={pressed ? SECTION_TITLE_PRESSED_OPACITY : 1}>
          <Text textId={titleId} variant="textBodyBold" />
          <ArrowRightIcon width={SECTION_TITLE_ICON_SIZE} height={SECTION_TITLE_ICON_SIZE} />
        </Box>
      )}
    </Pressable>
  );
}

export default HomeSectionTitle;

const styles = StyleSheet.create({
  fit: {
    alignSelf: 'flex-start',
  },
});
