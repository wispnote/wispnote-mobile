import React from 'react';
import { ScrollView as NativeScrollView, StyleSheet } from 'react-native';

import Box from 'components/core/Box';

import spacing from 'theme/spacing';

import { THomeGroupsProps } from '../Home.types';
import HomeGroupCard from './HomeGroupCard';
import HomeSectionTitle from './HomeSectionTitle';

function HomeGroups({ noteGroups, onSeeAllPress }: THomeGroupsProps) {
  return (
    <Box gap="sm">
      <Box px="xs">
        <HomeSectionTitle titleId="label.groups" onPress={onSeeAllPress} testID="homeGroupsTitle" />
      </Box>
      <NativeScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.list}
        contentContainerStyle={styles.listContent}>
        {noteGroups.map((noteGroup) => (
          <HomeGroupCard key={noteGroup.id} noteGroup={noteGroup} />
        ))}
      </NativeScrollView>
    </Box>
  );
}

export default HomeGroups;

const styles = StyleSheet.create({
  list: {
    marginHorizontal: -spacing.m,
  },
  listContent: {
    gap: spacing.sm,
    paddingHorizontal: spacing.m,
  },
});
