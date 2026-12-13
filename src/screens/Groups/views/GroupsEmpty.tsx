import React from 'react';

import ListEmptyContent from 'components/ListEmptyContent';
import ScrollView from 'components/ScrollView';

function GroupsEmpty() {
  return (
    <ScrollView>
      <ListEmptyContent
        titleId="screens.groups.empty.title"
        descriptionId="screens.groups.empty.description"
      />
    </ScrollView>
  );
}

export default GroupsEmpty;
