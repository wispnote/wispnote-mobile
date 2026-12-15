import React, { memo } from 'react';
import { Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';

import Avatar from 'components/core/Avatar';
import Box from 'components/core/Box';
import Text from 'components/core/Text';

import { getIconBySourceKind, getLabelIdBySourceKind } from 'enums/SourceKind';
import formatNoteDate from 'helpers/formatNoteDate';
import getSourceTitle from 'helpers/getSourceTitle';

import { SOURCE_ITEM_MIN_HEIGHT, SOURCE_ITEM_PRESSED_OPACITY } from '../Sources.constants';
import { TSourcesItemProps } from '../Sources.types';

function SourcesItem({ source, onPress }: TSourcesItemProps) {
  const { t } = useTranslation();

  function handlePress() {
    onPress(source);
  }

  return (
    <Pressable accessibilityRole="button" onPress={handlePress} testID="sourcesItem">
      {({ pressed }) => (
        <Box
          flexDirection="row"
          alignItems="center"
          gap="sm"
          minHeight={SOURCE_ITEM_MIN_HEIGHT}
          py="sm"
          opacity={pressed ? SOURCE_ITEM_PRESSED_OPACITY : 1}>
          <Avatar
            size="small"
            icon={getIconBySourceKind(source.kind)}
            iconColor="textSecondary"
            backgroundColor="backgroundSecondary"
            borderColor="transparent"
          />
          <Box flex={1}>
            <Text variant="textBodyBold" numberOfLines={1}>
              {getSourceTitle(source)}
            </Text>
            {source.appName ? (
              <Text variant="textBodySub" color="textSecondary" numberOfLines={1}>
                {source.appName}
              </Text>
            ) : (
              <Text
                textId={getLabelIdBySourceKind(source.kind)}
                variant="textBodySub"
                color="textSecondary"
                numberOfLines={1}
              />
            )}
          </Box>
          <Box alignItems="flex-end">
            <Text variant="textBodySub">{t('label.noteCount', { count: source.noteCount })}</Text>
            <Text variant="textBodySmall" color="textTertiary">
              {formatNoteDate({ isoDate: source.lastActivityAt, t, style: 'time' })}
            </Text>
          </Box>
        </Box>
      )}
    </Pressable>
  );
}

export default memo(SourcesItem);
