import React from 'react';

import Box from 'components/core/Box';
import Button from 'components/core/Button';
import Text from 'components/core/Text';
import ScrollView from 'components/ScrollView';

import { TListErrorContentProps } from './ListErrorContent.types';

function ListErrorContent({
  titleId = 'errors.processingErrorResult',
  descriptionId = 'errors.tryAgainLater',
  buttonProps,
}: TListErrorContentProps) {
  return (
    <ScrollView>
      <Box flex={1} alignItems="center" justifyContent="center" px="l">
        <Text textId={titleId} textAlign="center" variant="titleSubsection" />
        <Text
          textId={descriptionId}
          textAlign="center"
          variant="textBodySub"
          color="textSecondary"
          mt="s"
        />
        {buttonProps && (
          <Box mt="l">
            <Button block={false} variant="secondary" {...buttonProps} />
          </Box>
        )}
      </Box>
    </ScrollView>
  );
}

export default ListErrorContent;
