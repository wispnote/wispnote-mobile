import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import Text from 'components/core/Text';
import { WispLogoIcon } from 'components/Icons';

import getAvatarColorKeyByHash from 'helpers/getAvatarColorKeyByHash';

import {
  GROUP_CARD_BORDER_RADIUS,
  GROUP_CARD_HEIGHT,
  GROUP_CARD_MARK_OPACITY,
  GROUP_CARD_MARK_SIZE,
  GROUP_CARD_MARK_STROKE_WIDTH,
  GROUP_CARD_WIDTH,
} from '../Home.constants';
import { THomeGroupCardProps } from '../Home.types';
import HomeGroupCardBackground from './HomeGroupCardBackground';

function HomeGroupCard({ noteGroup }: THomeGroupCardProps) {
  const { t } = useTranslation();

  return (
    <Box
      width={GROUP_CARD_WIDTH}
      height={GROUP_CARD_HEIGHT}
      p="m"
      justifyContent="space-between"
      overflow="hidden"
      borderRadius={GROUP_CARD_BORDER_RADIUS}
      backgroundColor={getAvatarColorKeyByHash(noteGroup.title)}
      testID="homeGroupCard">
      <HomeGroupCardBackground noteGroupId={noteGroup.id} />
      <Box style={styles.mark} opacity={GROUP_CARD_MARK_OPACITY}>
        <WispLogoIcon
          width={GROUP_CARD_MARK_SIZE}
          height={GROUP_CARD_MARK_SIZE}
          iconColor="textOnColor"
          strokeWidth={GROUP_CARD_MARK_STROKE_WIDTH}
        />
      </Box>
      <Text variant="titleSubsection" color="textOnColor" numberOfLines={2}>
        {noteGroup.title}
      </Text>
      <Text variant="textBodySub" color="textOnColor">
        {t('label.noteCount', { count: noteGroup.noteCount })}
      </Text>
    </Box>
  );
}

export default memo(HomeGroupCard);

const styles = StyleSheet.create({
  mark: {
    position: 'absolute',
    right: -24,
    bottom: -36,
  },
});
