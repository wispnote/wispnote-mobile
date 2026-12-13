import React from 'react';

import ListEmptyContent from 'components/ListEmptyContent';
import ScrollView from 'components/ScrollView';

function SourcesEmpty() {
  return (
    <ScrollView>
      <ListEmptyContent
        titleId="screens.sources.empty.title"
        descriptionId="screens.sources.empty.description"
      />
    </ScrollView>
  );
}

export default SourcesEmpty;
