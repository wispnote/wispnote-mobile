import React from 'react';
import { Linking, Pressable } from 'react-native';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import TextLink from 'components/core/TextLink';

import { NOOP } from 'constants/noop';
import { PRIVACY_POLICY_URL } from 'constants/webUrls';

import { TAiPermissionSlideProps } from '../AiPermission.types';
import AiPermissionAsk from './AiPermissionAsk';
import AiPermissionNotes from './AiPermissionNotes';

function AiPermissionSlide({ slide, isActive, width, onPress }: TAiPermissionSlideProps) {
  const isAsk = slide.visual === 'ask';

  function handlePrivacyPress() {
    Linking.openURL(PRIVACY_POLICY_URL).catch(NOOP);
  }

  return (
    <Pressable accessible={false} onPress={onPress}>
      <Box flex={1} width={width} px="l" pb="l">
        <Box flex={1} alignItems="center" justifyContent="center">
          {isActive && isAsk && <AiPermissionAsk />}
          {isActive && !isAsk && <AiPermissionNotes hasGroups={slide.visual === 'groups'} />}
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
