import React from 'react';
import { Linking, Pressable, StyleSheet } from 'react-native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import TextLink from 'components/core/TextLink';

import { NOOP } from 'constants/noop';
import { PRIVACY_POLICY_URL } from 'constants/webUrls';

import { TAiPermissionSlideProps } from '../AiPermission.types';
import AiPermissionAsk from './AiPermissionAsk';
import AiPermissionNotes from './AiPermissionNotes';

function AiPermissionSlide({ slide, onPress }: TAiPermissionSlideProps) {
  const isAsk = slide.visual === 'ask';

  function handlePrivacyPress() {
    Linking.openURL(PRIVACY_POLICY_URL).catch(NOOP);
  }

  return (
    <Pressable accessible={false} style={styles.slide} onPress={onPress}>
      <Box flex={1} px="l" pb="l">
        <Box flex={1} alignItems="center" justifyContent="center">
          {isAsk ? (
            <AiPermissionAsk />
          ) : (
            <AiPermissionNotes hasGroups={slide.visual === 'groups'} />
          )}
        </Box>
        <Text textId={slide.titleId} variant="titleSection" textAlign="center" mb="s" />
        <Text
          textId={slide.descriptionId}
          variant="textBody"
          color="textSecondary"
          textAlign="center"
        />
        {isAsk && (
          <Box mt="s">
            <TextLink
              labelId="label.privacyPolicy"
              block
              onPress={handlePrivacyPress}
              testID="aiPermissionPrivacyLink"
            />
          </Box>
        )}
      </Box>
    </Pressable>
  );
}

export default AiPermissionSlide;

const styles = StyleSheet.create({
  slide: {
    flex: 1,
  },
});
