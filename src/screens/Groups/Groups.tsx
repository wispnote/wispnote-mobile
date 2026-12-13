import React from 'react';

import ListEmptyContent from 'components/ListEmptyContent';
import ScrollView from 'components/ScrollView';

import useTabHeaderOptions from 'hooks/useTabHeaderOptions';

function Groups() {
  useTabHeaderOptions();

  return (
    <ScrollView>
      <ListEmptyContent
        titleId="screens.groups.empty.title"
        descriptionId="screens.groups.empty.description"
      />
    </ScrollView>
  );
}

export default Groups;
