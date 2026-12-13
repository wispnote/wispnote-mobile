import React from 'react';
import { Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';

import Avatar from 'components/core/Avatar';
import GlassView from 'components/core/GlassView';
import { User01Icon } from 'components/Icons';

import spacing from 'theme/spacing';

import { PROFILE_AVATAR_BORDER_RADIUS, PROFILE_AVATAR_SIZE } from './Navigation.constants';
import { TNavigationHeaderProfileProps } from './Navigation.types';

function NavigationHeaderProfile({ onPress }: TNavigationHeaderProfileProps) {
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={onPress}
      hitSlop={spacing.m}
      accessibilityRole="button"
      accessibilityLabel={t('label.settings')}
      testID="profileButton">
      {({ pressed }) => (
        <GlassView
          borderRadius={PROFILE_AVATAR_BORDER_RADIUS}
          fallbackTintColor="glassFallbackFill"
          isInteractive
          pressed={pressed}>
          <Avatar
            size={PROFILE_AVATAR_SIZE}
            backgroundColor="transparent"
            borderColor="transparent"
            icon={User01Icon}
            iconColor="textSecondary"
          />
        </GlassView>
      )}
    </Pressable>
  );
}

export default NavigationHeaderProfile;
