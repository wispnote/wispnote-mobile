import React from 'react';
import Animated, { FadeInDown, FadeInLeft } from 'react-native-reanimated';

import Box from 'components/core/Box';
import Card from 'components/core/Card';
import Text from 'components/core/Text';

import { NOTE_ENTER_DELAY, NOTE_ICON_BOX_SIZE, NOTE_ICON_SIZE } from '../AiPermission.constants';
import { TAiPermissionNoteRowProps } from '../AiPermission.types';

function AiPermissionNoteRow({ note, hasGroup, index }: TAiPermissionNoteRowProps) {
  const { titleId, groupId, icon: Icon, color } = note;
  const delay = (index + 1) * NOTE_ENTER_DELAY;

  return (
    <Animated.View entering={hasGroup ? undefined : FadeInDown.delay(delay)}>
      <Card p="sm" flexDirection="row" alignItems="center" gap="sm">
        <Box
          width={NOTE_ICON_BOX_SIZE}
          height={NOTE_ICON_BOX_SIZE}
          borderRadius={NOTE_ICON_BOX_SIZE / 2}
          alignItems="center"
          justifyContent="center"
          backgroundColor={color}>
          <Icon width={NOTE_ICON_SIZE} height={NOTE_ICON_SIZE} iconColor="textOnColor" />
        </Box>
        <Box flex={1}>
          <Text textId={titleId} variant="textBodySubBold" numberOfLines={1} />
        </Box>
        {hasGroup && (
          <Animated.View entering={FadeInLeft.delay(delay)}>
            <Box px="sm" py="xs" borderRadius={NOTE_ICON_BOX_SIZE} backgroundColor={color}>
              <Text textId={groupId} variant="textBodySmallBold" color="textOnColor" />
            </Box>
          </Animated.View>
        )}
      </Card>
    </Animated.View>
  );
}

export default AiPermissionNoteRow;
