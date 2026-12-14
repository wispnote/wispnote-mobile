import React from 'react';
import { Pressable } from 'react-native';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { ChevronRightIcon } from 'components/Icons';

import { ROW_CHEVRON_SIZE, ROW_MIN_HEIGHT, ROW_PRESSED_OPACITY } from '../NoteDetail.constants';
import { TNoteDetailRowProps } from '../NoteDetail.types';

function NoteDetailRow({
  icon,
  iconColor = 'textSecondary',
  title,
  titleId,
  titleColor = 'textPrimary',
  subtitle,
  showChevron = false,
  onPress,
  testID,
}: TNoteDetailRowProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} testID={testID}>
      {({ pressed }) => (
        <Box
          flexDirection="row"
          alignItems="center"
          gap="sm"
          minHeight={ROW_MIN_HEIGHT}
          py="sm"
          opacity={pressed ? ROW_PRESSED_OPACITY : 1}>
          <Avatar
            size="small"
            icon={icon}
            iconColor={iconColor}
            backgroundColor="backgroundSecondary"
            borderColor="transparent"
          />
          <Box flex={1}>
            <Text textId={titleId} variant="textBodyBold" color={titleColor} numberOfLines={1}>
              {title}
            </Text>
            {!!subtitle && (
              <Text variant="textBodySub" color="textSecondary" numberOfLines={1}>
                {subtitle}
              </Text>
            )}
          </Box>
          {showChevron && (
            <ChevronRightIcon
              width={ROW_CHEVRON_SIZE}
              height={ROW_CHEVRON_SIZE}
              iconColor="textTertiary"
            />
          )}
        </Box>
      )}
    </Pressable>
  );
}

export default NoteDetailRow;
